// your code here
document.getElementById("button").addEventListener("click", function(e){
	const name = document.getElementById("name").value.trim();
	const year = document.getElementById("year").value.trim();

	const param = new URLRequestParams();
	if (name) param.append("name", name);
	if(year) param.append("year", year); 

	params.toString();
	const url ="https://loalhost:8080/";
	url += "?" + params;

	document.getElementById("url").textContent = url;
});