package ma.wafa.docunotaire.dto;
import lombok.Data;
import ma.wafa.docunotaire.enums.MotifRejet;
import java.time.LocalDateTime;

@Data
public class RejetResponseDto {
    private Long id;
    private MotifRejet motif;
    private String commentaire;
    private Long documentId;
    private LocalDateTime createdAt;
}
