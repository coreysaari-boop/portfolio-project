document.addEventListener("DOMContentLoaded", function () {
  const countrySelect = document.getElementById("country");
  const stateSelect = document.getElementById("state");
  const stateHidden = document.getElementById("state-hidden");
  	
  //Fetch country list from API
  async function loadCountries() {
    const response = await fetch('https://countriesnow.space/api/v0.1/countries/positions');
    const data = await response.json();
  
    data.data.forEach(country => {
      const option = document.createElement("option");
	  option.value = country.name;
	  option.textContent = country.name;
	  countrySelect.appendChild(option);
    });
  }

  //Fetch states based on chosen country
  async function loadStates(countryName) {
    const response = await fetch('https://countriesnow.space/api/v0.1/countries/states', {
      method: 'POST',
	  headers: { 'Content-Type': 'application/json' },
	  body: JSON.stringify({ country: countryName })
    });
  
    const data = await response.json();
    stateSelect.innerHTML = '<option value=""></option>';
  
    if (data.data.states.length === 0) {
      const naOption = document.createElement("option");
	  naOption.value = "N/A";
	  naOption.textContent = "N/A";
	  stateSelect.appendChild(naOption);
	  stateSelect.disabled = true;
	  stateHidden.value = "N/A";
	} else {
	  stateSelect.disabled = false;
	  data.data.states.forEach(state => {
	    const option = document.createElement("option");
		option.value = state.name;
		option.textContent = state.name;
		stateSelect.appendChild(option);
	  });
	  stateHidden.value = "";
    }
  }

  //Add event listener to country dropdown
  countrySelect.addEventListener("change", function() {
    const selectedCountry = this.value;
    if (selectedCountry) {
      loadStates(selectedCountry);
    }
  });
  
  document.getElementById("customer-info").addEventListener("submit", function() {
    if (stateSelect.disabled) {
	  stateSelect.removeAttribute("name");
	}
  });

  //Initialize on page load
  loadCountries();
});