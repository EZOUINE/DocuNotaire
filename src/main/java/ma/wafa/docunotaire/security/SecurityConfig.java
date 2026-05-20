package ma.wafa.docunotaire.security;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.List;

@Configuration
@EnableWebSecurity
@RequiredArgsConstructor
public class SecurityConfig {
    private final JwtFilter jwtFilter;
    @Bean
     public SecurityFilterChain securityFilterChain(HttpSecurity http, CorsConfigurationSource corsConfigurationSource) throws Exception {
        http
                .cors(cors ->cors.configurationSource(corsConfigurationSource()))
                .csrf(csrf -> csrf.disable())
                .sessionManagement(session -> session
                        .sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authorizeHttpRequests(auth ->auth
                        .requestMatchers("/api/auth/login").permitAll()
                        .requestMatchers(HttpMethod.POST, "/api/auth/register").permitAll()
                        .requestMatchers(HttpMethod.GET, "/api/dossiers/recherche").hasRole("CHARGE_ACTES")
                        .requestMatchers(HttpMethod.GET, "/api/dossiers/notaire/**").hasRole("NOTAIRE")
                        .requestMatchers(HttpMethod.POST, "/api/dossiers").hasRole("CHARGE_ACTES")
                        .requestMatchers(HttpMethod.PUT, "/api/dossiers/**").hasRole("CHARGE_ACTES")
                        .requestMatchers(HttpMethod.DELETE, "/api/dossiers/**").hasRole("CHARGE_ACTES")
                        .requestMatchers(HttpMethod.GET, "/api/dossiers").hasRole("CHARGE_ACTES")
                        .requestMatchers(HttpMethod.GET, "/api/dossiers/**").hasAnyRole("CHARGE_ACTES", "NOTAIRE")
                        .requestMatchers(HttpMethod.POST, "/api/documents").hasRole("NOTAIRE")
                        .requestMatchers(HttpMethod.PUT, "/api/documents/*/valider").hasRole("CHARGE_ACTES")
                        .requestMatchers(HttpMethod.PUT, "/api/documents/*/rejeter").hasRole("CHARGE_ACTES")
                        .requestMatchers(HttpMethod.DELETE, "/api/documents/**").hasRole("NOTAIRE")
                        .requestMatchers(HttpMethod.GET, "/api/documents/**").hasAnyRole("CHARGE_ACTES", "NOTAIRE")
                        .requestMatchers(HttpMethod.POST, "/api/rejets/**").hasRole("CHARGE_ACTES")
                        .requestMatchers(HttpMethod.GET, "/api/rejets/**").hasAnyRole("CHARGE_ACTES", "NOTAIRE")
                        .anyRequest().authenticated()
                )
                .addFilterBefore(jwtFilter, UsernamePasswordAuthenticationFilter.class);
        return http.build();
    }
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration config = new CorsConfiguration();
        config.setAllowedOrigins(List.of("http://localhost:5173"));
        config.setAllowedMethods(List.of("GET", "POST", "PUT", "DELETE", "OPTIONS"));
        config.setAllowedHeaders(List.of("*"));
        config.setAllowCredentials(true);
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", config);
        return source;
    }
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration config) throws Exception {
        return config.getAuthenticationManager();
    }
}

