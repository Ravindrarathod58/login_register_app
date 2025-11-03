package com.auth.servlets;

import java.io.IOException;
import java.io.PrintWriter;
import java.util.HashMap;
import java.util.Map;

import com.auth.config.DatabaseConfig;
import com.auth.dto.UserDTO;
import com.auth.service.UserService;
import com.google.gson.Gson;
import com.google.gson.JsonObject;

import jakarta.servlet.ServletException;
import jakarta.servlet.annotation.WebServlet;
import jakarta.servlet.http.HttpServlet;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;

@WebServlet("/api/auth/register")
public class RegisterServlet extends HttpServlet {
	private static final long serialVersionUID = 1L;
	private Gson json = new Gson();
	private UserService service = new UserService();
	@Override
	protected void doPost(HttpServletRequest req, HttpServletResponse resp) throws ServletException, IOException {
		resp.setContentType("application/json");
		resp.setCharacterEncoding("UTF-8");
		Map<String, String> respMap = new HashMap<String, String>();
		try {
			JsonObject reqJson = json.fromJson(req.getReader(), JsonObject.class);
			
			String name = reqJson.has("fullName") ? reqJson.get("fullName").getAsString() : "";
			String email = reqJson.has("email") ? reqJson.get("email").getAsString() : "";
			String password = reqJson.has("password") ? reqJson.get("password").getAsString() : "";
			
			 UserDTO user = new UserDTO(name, email, password);
			 
			 service.registerUser(user);
			 
			 
			 respMap.put("message", "User registered successfully");
			 respMap.put("status", "success");
			 resp.setStatus(HttpServletResponse.SC_OK);
			 
		}
		catch(IllegalArgumentException e) {
			 respMap.put("status", "failed");
			 respMap.put("message", e.getMessage());
			 resp.setStatus(HttpServletResponse.SC_BAD_REQUEST);
		}
		catch(Exception e) {
			 respMap.put("status", "failed");
			 respMap.put("message", "Something went wrong");
			 resp.setStatus(HttpServletResponse.SC_INTERNAL_SERVER_ERROR);	
		}
		
		try(PrintWriter out = resp.getWriter()){
			out.print(json.toJson(respMap));
		}
		
		
	}	
}
