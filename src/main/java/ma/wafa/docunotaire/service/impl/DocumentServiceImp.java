package ma.wafa.docunotaire.service.impl;
import jdk.jfr.TransitionTo;
import lombok.RequiredArgsConstructor;
import ma.wafa.docunotaire.dto.DocumentRequestDto;
import ma.wafa.docunotaire.dto.DocumentResponseDto;
import ma.wafa.docunotaire.entity.Document;
import ma.wafa.docunotaire.entity.Dossier;
import ma.wafa.docunotaire.enums.StatutDocument;
import ma.wafa.docunotaire.exception.ResourceNotFoundException;
import ma.wafa.docunotaire.repository.DocumentRepository;
import ma.wafa.docunotaire.repository.DossierRepository;
import ma.wafa.docunotaire.repository.RejetRepository;
import ma.wafa.docunotaire.service.DocumentService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class DocumentServiceImp implements DocumentService {
    private final DossierRepository dossierRepository;
    private final DocumentRepository documentRepository;
    private final RejetRepository rejetRepository;

@Override
    public DocumentResponseDto ajouterDocument(DocumentRequestDto dto) {
        Dossier dossier = dossierRepository.findById(dto.getDossierId())
                .orElseThrow(() -> new ResourceNotFoundException("Dossier non trouvé"));
        Document document = new Document();
        document.setDossier(dossier);
        document.setNom(dto.getNom());
        document.setType(dto.getType());
        document.setStatut(StatutDocument.EN_ATTENTE);
        document.setCreatedAt(LocalDateTime.now());
        document.setUpdatedAt(LocalDateTime.now());
        return toDTO(documentRepository.save(document));
    }
    @Override
    public List<DocumentResponseDto> getDocumentsByDossier(Long dossierId) {
        return documentRepository.findByDossierId(dossierId)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }
    @Override
    public DocumentResponseDto getDocumentById(Long id) {
        Document document= documentRepository.findById(id)
                .orElseThrow(()-> new ResourceNotFoundException("Document "));
        return toDTO(document);
    }
    @Override
    public DocumentResponseDto validerDocument(Long id) {
        Document document= documentRepository.findById(id)
                .orElseThrow(()-> new ResourceNotFoundException("Document non trouvé"));
        document.setStatut(StatutDocument.VALIDE);
        document.setUpdatedAt(LocalDateTime.now());
        return toDTO(documentRepository.save(document));
    }
    @Override
    public DocumentResponseDto rejeterDocument(Long id) {
        Document document= documentRepository.findById(id)
                .orElseThrow(()-> new ResourceNotFoundException("Document non trouvé"));
        document.setStatut(StatutDocument.REJETE);
        document.setUpdatedAt(LocalDateTime.now());
        return toDTO(documentRepository.save(document));
    }

    @Override
    public void supprimerDocument(Long id) {
        Document document = documentRepository.findById(id)
                .orElseThrow(()-> new ResourceNotFoundException("Document non trouvé"));
        rejetRepository.deleteAll(rejetRepository.findByDocumentId(id));
        documentRepository.delete(document);
    }

    private DocumentResponseDto toDTO(Document document) {
        DocumentResponseDto dto = new DocumentResponseDto();
        dto.setId(document.getId());
        dto.setNom(document.getNom());
        dto.setType(document.getType());
        dto.setStatut(document.getStatut());
        dto.setDossierId(document.getDossier().getId());
        dto.setCreatedAt(document.getCreatedAt());
        return dto;
    }
}
