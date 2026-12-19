package com.nebula.lms.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI lmsOpenAPI() {
        return new OpenAPI()
                .info(new Info()
                        .title("Learning Management System (LMS) API")
                        .description("REST API documentation for browsing courses, viewing course details, enrolling students, and listing student enrollments.")
                        .version("1.0.0")
                        .contact(new Contact()
                                .name("Nebula LMS Team")
                                .email("support@nebula-lms.local")));
    }
}
