package ma.wafa.docunotaire.service.impl;

import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import ma.wafa.docunotaire.dto.DocumentResponseDto;
import ma.wafa.docunotaire.dto.DossierRequestDto;
import ma.wafa.docunotaire.dto.DossierResponseDto;
import ma.wafa.docunotaire.entity.Dossier;
import ma.wafa.docunotaire.entity.Document;
import ma.wafa.docunotaire.entity.Utilisateur;
import ma.wafa.docunotaire.enums.StatutDossier;
import ma.wafa.docunotaire.exception.ResourceNotFoundException;
import ma.wafa.docunotaire.repository.DocumentRepository;
import ma.wafa.docunotaire.repository.DossierRepository;
import ma.wafa.docunotaire.repository.RejetRepository;
import ma.wafa.docunotaire.repository.UtilisateurRepository;
import ma.wafa.docunotaire.service.DossierService;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Transactional
public class DossierServiceImpl implements DossierService {

    private final UtilisateurRepository utilisateurRepository;
    private final DossierRepository dossierRepository;
    private final DocumentRepository documentRepository;
    private final RejetRepository rejetRepository;

    @Override
    public DossierResponseDto creerDossier(DossierRequestDto dto) {

        if (dossierRepository.existsByCinClient(dto.getCinClient())) {
            throw new ResourceNotFoundException("Le dossier existe déjà pour ce client! ");
        }
        Utilisateur notaire = utilisateurRepository
                .findById(dto.getNotaireId())
                .orElseThrow(()-> new ResourceNotFoundException("Notaire non trouvé"));
        Dossier dossier = new Dossier();
        dossier.setNomClient(dto.getNomClient());
        dossier.setCinClient(dto.getCinClient());
        dossier.setMontantCredit(dto.getMontantCredit());
        dossier.setNotaire(notaire);
        dossier.setStatut(StatutDossier.EN_COURS);
        dossier.setCreatedAt(LocalDateTime.now());
        dossier.setUpdatedAt(LocalDateTime.now());

        return toDTO(dossierRepository.save(dossier));
    }
    @Override
    public List<DossierResponseDto> getDossiers(){
        return dossierRepository.findAll()
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }
    @Override
    public List<DossierResponseDto> getDossiersByNotaire(Long notaireId){
        return dossierRepository.findByNotaireId(notaireId)
                .stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }
    @Override
    public DossierResponseDto getDossierById(Long id){
        Dossier dossier = dossierRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Dossier non trouvé"));
        return toDTO(dossier);
    }
    @Override
    public void supprimerDossier(Long id) {
        Dossier dossier = dossierRepository.findById(id)
                .orElseThrow(()-> new ResourceNotFoundException("Dossier non trouvé"));
        List<Document> documents = documentRepository.findByDossierId(id);
        for(Document doc : documents){
            rejetRepository.deleteAll(rejetRepository.findByDocumentId(doc.getId()));
        }
        documentRepository.deleteAll(documents);
        dossierRepository.delete(dossier);
    }

    @Override
    public DossierResponseDto modifierDossier(Long id, DossierRequestDto dto) {
        Dossier dossier = dossierRepository.findById(id)
                .orElseThrow(()-> new ResourceNotFoundException("Dossier non trouvé"));
        if (dto.getNomClient() != null) {
            dossier.setNomClient(dto.getNomClient());
        }
        if (dto.getCinClient() != null) {
            dossier.setCinClient(dto.getCinClient());
        }
        if (dto.getMontantCredit() != null) {
            dossier.setMontantCredit(dto.getMontantCredit());
        }
        if (dto.getNotaireId() != null) {
            Utilisateur notaire = utilisateurRepository.findById(dto.getNotaireId())
                    .orElseThrow(()-> new ResourceNotFoundException("Notaire non trouvé"));
            dossier.setNotaire(notaire);
        }
        dossier.setUpdatedAt(LocalDateTime.now());
        return toDTO(dossierRepository.save(dossier));
    }

    @Override
    public List<DossierResponseDto> rechercheDossiers(String query) {
        String q = query.toLowerCase();
        return dossierRepository.findAll()
                .stream()
                .filter(d ->
                                (d.getNomClient() != null && d.getNomClient().toLowerCase().contains(q)) ||
                                (d.getCinClient() !=null && d.getCinClient().toLowerCase().contains(q)) ||
                                        (d.getReference() !=null && d.getReference().toLowerCase().contains(q)) ||
                                        (d.getNotaire() !=null && (
                                                d.getNotaire().getNom().toLowerCase().contains(q) ||
                                                d.getNotaire().getPrenom().toLowerCase().contains(q))) ||
                                        String.valueOf(d.getMontantCredit()).contains(q)
                        )
                .map(this::toDTO)
                .collect(Collectors.toList());
    }


    private DossierResponseDto toDTO(Dossier dossier){
        DossierResponseDto dto = new DossierResponseDto();
        dto.setId(dossier.getId());
        dto.setReference(dossier.getReference());
        dto.setNomClient(dossier.getNomClient());
        dto.setCinClient(dossier.getCinClient());
        dto.setMontantCredit(dossier.getMontantCredit());
        dto.setStatut(dossier.getStatut());
        dto.setCreatedAt(dossier.getCreatedAt());
        if (dossier.getNotaire() != null) {
            dto.setNomNotaire(dossier.getNotaire().getNom()
                    + " " +dossier.getNotaire().getPrenom());
            dto.setNotaireId(dossier.getNotaire().getId());
        }
        List<DocumentResponseDto> documents = dossier.getDocuments()
                .stream()
                .map(this::documentToDto)
                .collect(Collectors.toList());
        dto.setDocuments(documents);

        return dto;
    }
    private DocumentResponseDto documentToDto(Document document){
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
