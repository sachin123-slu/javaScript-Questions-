//Cross Origin Resource Sharing

//CORS is a browser security mechanism that allows or restricts web pages from requesting resources from a different origin unless the server explicitly permits it. 

//example

/* Suppose
1).FrontEnd :=> http://localhost:3000
2).BackEnd API:=> http://localhost:5000
3).FrontEnd tries to get data :=> fetch("http://localhost:5000/users")
4).The browser checks :=> “This request is coming from a different origin.”
5).How Server Allows it :=> Backend sends permission:
//Access-Control-Allow-Origin: http://localhost:3000*/

//When the frontend tries to access data from the backend, the browser checks whether the origin of the frontend and backend are the same or different.


/*If the origins are different, the browser blocks the request for security reasons and shows a CORS error.
To allow the request, the backend must give permission using the Access-Control-Allow-Origin header.*/

//Origin = Protocol + Domain + Port

//https://example.com:443

/*Protocol → https,
Domain → example.com,
Port → 443*/