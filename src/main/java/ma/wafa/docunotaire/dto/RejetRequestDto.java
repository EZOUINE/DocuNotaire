package ma.wafa.docunotaire.dto;
import lombok.Data;
import ma.wafa.docunotaire.enums.MotifRejet;

@Data
public class RejetRequestDto {
    private MotifRejet motif;
    private String commentaire;
}
