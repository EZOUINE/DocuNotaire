package ma.wafa.docunotaire.service.impl;

import lombok.RequiredArgsConstructor;
import ma.wafa.docunotaire.dto.RejetRequestDto;
import ma.wafa.docunotaire.dto.RejetResponseDto;
import ma.wafa.docunotaire.entity.Document;
import ma.wafa.docunotaire.entity.Rejet;
import ma.wafa.docunotaire.entity.Utilisateur;
import ma.wafa.docunotaire.enums.MotifRejet;
import ma.wafa.docunotaire.exception.ResourceNotFoundException;
import ma.wafa.docunotaire.repository.DocumentRepository;
import ma.wafa.docunotaire.repository.RejetRepository;
import ma.wafa.docunotaire.repository.UtilisateurRepository;
import ma.wafa.docunotaire.service.RejetService;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class RejetServiceImp implements RejetService {

    private final RejetRepository rejetRepository;
    private final DocumentRepository documentRepository;
    private final UtilisateurRepository utilisateurRepository;

    @Override
    public RejetResponseDto creerRejet(RejetRequestDto dto, Long documentId, Long chargeActesId) {
        System.out.println("===RejetService===");
        System.out.println("motif :" + dto.getMotif());
        System.out.println("commentaire:" + dto.getCommentaire());
        Document document = documentRepository.findById(documentId)
                .orElseThrow(()-> new ResourceNotFoundException("Document non trouvé"));

        Utilisateur chargeActes= utilisateurRepository.findById(chargeActesId)
                .orElseThrow(()-> new ResourceNotFoundException("Chargé d'actes non trouvé"));

        Rejet rejet = new Rejet();
        rejet.setDocument(document);
        rejet.setMotif(dto.getMotif());
        rejet.setCommentaire(dto.getCommentaire());
        rejet.setChargeActes(chargeActes);
        rejet.setCreatedAt(LocalDateTime.now());
        return toDTO(rejetRepository.save(rejet));
    }
    @Override
    public List<RejetResponseDto> getRejectsByDocumentId(Long documentId) {
        return rejetRepository.findByDocumentId(documentId)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }
    private RejetResponseDto toDTO(Rejet rejet) {
        RejetResponseDto dto = new RejetResponseDto();
        dto.setId(rejet.getId());
        dto.setMotif(rejet.getMotif());
        dto.setCommentaire(rejet.getCommentaire());
        dto.setCreatedAt(rejet.getCreatedAt());
        dto.setDocumentId(rejet.getDocument().getId());
        return dto;
    }

}
