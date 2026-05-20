package ma.wafa.docunotaire.controller;

import lombok.RequiredArgsConstructor;
import ma.wafa.docunotaire.dto.LoginRequestDto;
import ma.wafa.docunotaire.dto.LoginResponseDto;
import ma.wafa.docunotaire.entity.Utilisateur;
import ma.wafa.docunotaire.exception.ResourceNotFoundException;
import ma.wafa.docunotaire.repository.UtilisateurRepository;
import ma.wafa.docunotaire.security.JwtUtil;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class AuthController {
    private final UtilisateurRepository utilisateurRepository;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    @PostMapping("/login")
    public ResponseEntity<LoginResponseDto> login(
            @RequestBody LoginRequestDto dto) {
        Utilisateur utilisateur = utilisateurRepository.findByEmail(dto.getEmail())
                .orElseThrow(()->new ResourceNotFoundException("Email incorrect"));
        if (!passwordEncoder.matches(dto.getMotDePasse(), utilisateur.getMotDePasse())){
            throw new RuntimeException("Mot de passe incorrect");
        }
        String token = jwtUtil.generateToken(
                utilisateur.getEmail(),
                utilisateur.getRole().name()
        );
        LoginResponseDto response = new LoginResponseDto();
        response.setToken(token);
        response.setNom(utilisateur.getNom());
        response.setPrenom(utilisateur.getPrenom());
        response.setRole(utilisateur.getRole().name());
        response.setId(utilisateur.getId());
        return ResponseEntity.ok(response);
    }
    @PostMapping("/register")
    public ResponseEntity<String> register(@RequestBody Utilisateur utilisateur) {
        utilisateur.setMotDePasse(passwordEncoder.encode(utilisateur.getMotDePasse()));
        utilisateurRepository.save(utilisateur);
        return ResponseEntity.ok("Utilisateur créé avec succés");
    }

}
