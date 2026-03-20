//http://api.weatherapi.com/v1/current.json?key=3380b13027da4ec1bf083350251707&q=indore&aqi=no
const  temperatureField = document.querySelector(".temp");
const  locationField = document.querySelector(".location");
const  timeField = document.querySelector(".dateandtime p");
const  conditionField = document.querySelector(".condition ");
const  searchField = document.querySelector(".search_area");
const  form = document.querySelector('form');

form.addEventListener('submit' ,searchforlocation)


let target = 'mumbai'
const fetchresults = async () => {
    let url = `http://api.weatherapi.com/v1/current.json?key=3380b13027da4ec1bf083350251707&q=${target}&aqi=no`
     const res = await fetch(url)

     const data = await res.json()
      console.log(data)

      let locationname = data.location.name
      let time = data.location.localtime

      let temp = data.current.temp_c

      let condition = data.current.condition.text

      updateDetails(temp , locationname ,time , condition)
}
function updateDetails(temp , locationname ,dateandtime , condition){
    temperatureField.innerText= temp
    locationField.innerText= locationname
    timeField.innerText= dateandtime
    conditionField.innerText= condition
}

      function searchforlocation(e){
        e.preventDefault()

        target = searchField.value

        fetchresults()

      }

fetchresults()