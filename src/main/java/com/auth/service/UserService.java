package com.auth.service;

import org.mindrot.jbcrypt.BCrypt;

import com.auth.dao.UserDAO;
import com.auth.dto.UserDTO;

public class UserService {
	private UserDAO userDao = new UserDAO();
	
	public void registerUser(UserDTO user) throws Exception {
		if(user.getFullName() == null && !user.getFullName().isEmpty() && user.getFullName().trim().length() < 2) {
			throw new IllegalArgumentException("Name must be at least 2 character long");
		}
		
		if(user.getEmail() == null && !user.getEmail().matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {
			throw new IllegalArgumentException("Envalid email");
		}
		
		if(user.getPassword() == null && user.getPassword().length() < 8) {
			throw new IllegalArgumentException("Password must be atleast 8 characters long");
		}
		
		if(userDao.emailExist(user.getEmail())) {
			throw new IllegalArgumentException("Email already exist");
		}
		
		String hashPassword = BCrypt.hashpw(user.getPassword(), BCrypt.gensalt(12));
		user.setPassword(hashPassword);
		userDao.insertUser(user);
		
	}
	
}
