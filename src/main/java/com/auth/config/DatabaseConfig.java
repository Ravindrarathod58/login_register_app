package com.auth.config;

import javax.sql.DataSource;

import com.zaxxer.hikari.HikariConfig;
import com.zaxxer.hikari.HikariDataSource;

public class DatabaseConfig {
		private static HikariDataSource dataSource;
		
		static {
			try {
				HikariConfig config = new HikariConfig();
				config.setDriverClassName("com.mysql.cj.jdbc.Driver");
				config.setJdbcUrl("jdbc:mysql://localhost:3306/login_register_db");
				config.setUsername("root");
				config.setPassword("Ravindra@123");
				
				config.setMaximumPoolSize(5);
				config.setMinimumIdle(3);
				config.setIdleTimeout(30000);
				
				config.setConnectionTimeout(10000);
				config.setPoolName("Authentication App pool");
				
				
				dataSource = new HikariDataSource(config);
				
				System.out.print("Datasource Created");
			} catch (Exception e) {
				e.printStackTrace();
				throw new RuntimeException("Failed to create a Datasource");
			}
		}
		
		public static DataSource getDataSource() {
			return dataSource;
		}
		
		public static void close() {
			if(dataSource != null) {
				dataSource.close();
			}
		}
}
