package com.healthrisk.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

/**
 * Basic CORS configuration.
 * This allows a React frontend (running on a different port, e.g. localhost:3000
 * or localhost:5173) to send requests to this Spring Boot backend.
 *
 * This is intentionally simple - it is NOT an advanced security setup,
 * just enough to let the frontend and backend talk to each other during development.
 */
@Configuration
public class CorsConfig implements WebMvcConfigurer {

    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins(
                        "http://localhost:3000",  // Create React App default
                        "http://localhost:5173"   // Vite default
                )
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowedHeaders("*");
    }
}
