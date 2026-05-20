package ma.wafa.docunotaire.dto;
import lombok.Data;


@Data
public class LoginRequestDto {
    private String email;
    private String motDePasse;
}

