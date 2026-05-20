package ma.wafa.docunotaire.dto;
import lombok.Data;
import ma.wafa.docunotaire.enums.StatutDocument;
import ma.wafa.docunotaire.enums.TypeDocument;
import java.time.LocalDateTime;

@Data
public class DocumentResponseDto {
    private Long id;
    private String nom;
    private TypeDocument type;
    private Long dossierId;
    private StatutDocument statut;
    private LocalDateTime createdAt;
}
