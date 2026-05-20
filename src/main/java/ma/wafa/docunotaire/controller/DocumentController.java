package ma.wafa.docunotaire.controller;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import ma.wafa.docunotaire.dto.DocumentResponseDto;
import ma.wafa.docunotaire.dto.DossierResponseDto;
import ma.wafa.docunotaire.dto.DocumentRequestDto;
import ma.wafa.docunotaire.service.DocumentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/documents")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DocumentController {
    private final DocumentService documentService;

    @PostMapping
    public ResponseEntity<DocumentResponseDto> ajouterDocument(@Valid @RequestBody DocumentRequestDto dto) {
        return ResponseEntity.status(HttpStatus.CREATED).body(documentService.ajouterDocument(dto));
    }
    @GetMapping("/dossier/{dossierId}")
    public ResponseEntity<List<DocumentResponseDto>> getDocumentByDossier(@PathVariable Long dossierId) {
        return ResponseEntity.ok(documentService.getDocumentsByDossier(dossierId));
    }
    @GetMapping("/{id}")
    public ResponseEntity<DocumentResponseDto> getDocumentById(@PathVariable Long id) {
        return ResponseEntity.ok(documentService.getDocumentById(id));
    }
    @PutMapping("/{id}/valider")
    public ResponseEntity<DocumentResponseDto> validerDocument(@PathVariable Long id) {
        return ResponseEntity.ok(documentService.validerDocument(id));
    }
    @PutMapping("/{id}/rejeter")
    public ResponseEntity<DocumentResponseDto> rejeterDocument(@PathVariable Long id) {
        return ResponseEntity.ok(documentService.rejeterDocument(id));
    }
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> supprimerDocument(@PathVariable Long id) {
        documentService.supprimerDocument(id);
        return ResponseEntity.noContent().build();
    }

}
