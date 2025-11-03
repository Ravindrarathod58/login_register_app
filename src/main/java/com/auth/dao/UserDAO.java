package com.auth.dao;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;

import javax.sql.DataSource;

import com.auth.config.DatabaseConfig;
import com.auth.dto.UserDTO;

public class UserDAO {
	private DataSource dataSource;
	
	public UserDAO() {
		this.dataSource = DatabaseConfig.getDataSource();
	}
	
	public boolean emailExist(String email) throws SQLException{
		String query = "SELECT id FROM users WHERE email = ?";
		
		try(Connection con = dataSource.getConnection();
			PreparedStatement pst = con.prepareStatement(query)){
			pst.setString(1, email);
			ResultSet rs = pst.executeQuery();
			
			return rs.next();
		}
		
	}
	
	public void insertUser(UserDTO user) throws SQLException {
			String query = "INSERT INTO users (fullname, email, password) VALUES(?, ?, ?)";
			try(Connection con = dataSource.getConnection();
				PreparedStatement pst = con.prepareStatement(query)){
				pst.setString(1, user.getFullName());
				pst.setString(2, user.getEmail());
				pst.setString(3, user.getPassword());
				pst.executeUpdate(); 
			}
	}
}
