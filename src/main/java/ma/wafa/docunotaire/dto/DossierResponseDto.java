package ma.wafa.docunotaire.dto;
import java.time.LocalDateTime;

import lombok.Data;
import ma.wafa.docunotaire.enums.StatutDossier;
import java.util.List;


@Data
public class DossierResponseDto {
    private Long id;
    private String reference;
    private String nomClient;
    private String cinClient;
    private Double montantCredit;
    private StatutDossier statut;
    private String nomNotaire;
    private LocalDateTime createdAt;
    private Long notaireId;
    private List<DocumentResponseDto> documents;
}
