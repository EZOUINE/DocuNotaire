package ma.wafa.docunotaire.controller;
import lombok.RequiredArgsConstructor;
import ma.wafa.docunotaire.dto.RejetResponseDto;
import ma.wafa.docunotaire.dto.RejetRequestDto;
import ma.wafa.docunotaire.service.RejetService;
import ma.wafa.docunotaire.service.DocumentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/rejets")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class RejetController {
    private final RejetService rejetService;
    private final DocumentService documentService;

    @PostMapping("/document/{documentId}/charge/{chargeId}")
    public ResponseEntity<RejetResponseDto> creerRejet(@PathVariable Long documentId, @PathVariable Long chargeId, @RequestBody RejetRequestDto dto) {
        documentService.rejeterDocument(documentId);
        RejetResponseDto response = rejetService.creerRejet(dto, documentId, chargeId);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
    @GetMapping("/document/{documentId}")
    public ResponseEntity<List<RejetResponseDto>> getRejetByDocument(@PathVariable Long documentId) {
        return ResponseEntity.ok(rejetService.getRejectsByDocumentId(documentId));
    }
}
