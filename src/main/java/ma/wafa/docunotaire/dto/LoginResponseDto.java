package ma.wafa.docunotaire.dto;
import lombok.Data;

@Data
public class LoginResponseDto {
    private Long id;
    private String token;
    private String nom;
    private String prenom;
    private String role;
}





