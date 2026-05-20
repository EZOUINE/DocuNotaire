package ma.wafa.docunotaire.dto;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import lombok.Data;
import jakarta.validation.constraints.NotBlank;



@Data
public class DossierRequestDto {
    @NotBlank(message= "Le nom du client est obligatoire")
    private String nomClient;
    @NotBlank(message="Le CIN est obligatoire")
    private String cinClient;
    @NotNull(message="Le montant est obligatoire")
    @Positive(message = "Le montant doit être positif")
    private Double montantCredit;
    private Long notaireId;
}
