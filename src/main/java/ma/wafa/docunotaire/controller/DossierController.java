package ma.wafa.docunotaire.controller;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import ma.wafa.docunotaire.dto.DossierRequestDto;
import ma.wafa.docunotaire.dto.DossierResponseDto;
import ma.wafa.docunotaire.service.DossierService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Controller
@RequestMapping("/api/dossiers")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DossierController {
    private final DossierService dossierService;

    @PostMapping
    public ResponseEntity<DossierResponseDto> creerDossier(@Valid @RequestBody DossierRequestDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(dossierService.creerDossier(dto));
    }
    @GetMapping
    public ResponseEntity<List<DossierResponseDto>> getDossiers() {
        return ResponseEntity.ok(dossierService.getDossiers());
    }
    @GetMapping("/notaire/{notaireId}")
    public ResponseEntity<List<DossierResponseDto>> getDossiersByNotaire(@PathVariable Long notaireId) {
        return ResponseEntity.ok(dossierService.getDossiersByNotaire(notaireId));
    }
    @GetMapping("/{id}")
    public ResponseEntity<DossierResponseDto> getDossierById(@PathVariable Long id) {
        return ResponseEntity.ok(dossierService.getDossierById(id));
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void>supprimerDossier(@PathVariable Long id) {
        dossierService.supprimerDossier(id);
        return ResponseEntity.noContent().build();
    }
    @PutMapping("/{id}")
    public ResponseEntity<DossierResponseDto> modifierDossier(
            @PathVariable Long id,
            @Valid @RequestBody DossierRequestDto dto) {
        return ResponseEntity.ok(dossierService.modifierDossier(id, dto));
    }
    @GetMapping("/recherche")
    public ResponseEntity<List<DossierResponseDto>> rechercheDossiers(
            @RequestParam String query) {
        return ResponseEntity.ok(dossierService.rechercheDossiers(query));
    }


}
