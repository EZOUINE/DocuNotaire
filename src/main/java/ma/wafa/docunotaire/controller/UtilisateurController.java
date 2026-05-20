package ma.wafa.docunotaire.controller;

import lombok.RequiredArgsConstructor;
import ma.wafa.docunotaire.entity.Utilisateur;
import ma.wafa.docunotaire.enums.Role;
import ma.wafa.docunotaire.repository.UtilisateurRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/utilisateurs")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class UtilisateurController {
    private final UtilisateurRepository utilisateurRepository;
    @GetMapping("/notaires")
    public ResponseEntity<List<Utilisateur>> getNotaires() {
        return ResponseEntity.ok(utilisateurRepository.findByRole(Role.NOTAIRE));
    }
}
