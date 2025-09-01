const token = localStorage.getItem("token");
if (token) {
  const payloadBase64 = token.split('.')[1]; 
  const decodedPayload = JSON.parse(atob(payloadBase64));
  console.log(decodedPayload.username); 
  console.log(decodedPayload.role);     
}
