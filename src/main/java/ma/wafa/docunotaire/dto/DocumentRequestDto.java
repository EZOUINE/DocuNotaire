package ma.wafa.docunotaire.dto;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;
import ma.wafa.docunotaire.enums.TypeDocument;

@Data
public class DocumentRequestDto {
    @NotBlank(message="Le nom du document est obligatoire")
    private String nom;
    @NotNull(message="Le type du document est obligatoire")
    private TypeDocument type;
    @NotNull(message="Le dossier est obligatoire")
    private Long dossierId;

}
