package ma.wafa.docunotaire.entity;
import jakarta.persistence.*;
import lombok.Data;
import ma.wafa.docunotaire.enums.Role;

@Entity
@Table(name="utilisateur")
@Data

public class Utilisateur {
    @Id
    @GeneratedValue(strategy=GenerationType.IDENTITY)
    private Long id;
    private String nom;
    private String prenom;
    private String email;
    private String motDePasse;

    @Enumerated(EnumType.STRING)
    private Role role;
}
