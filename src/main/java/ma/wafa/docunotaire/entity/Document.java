package ma.wafa.docunotaire.entity;
import jakarta.persistence.*;
import lombok.Data;
import ma.wafa.docunotaire.enums.TypeDocument;
import ma.wafa.docunotaire.enums.StatutDocument;
import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "documents")
public class Document {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String nom;

    @Enumerated(EnumType.STRING)
    private StatutDocument statut;
    @Enumerated(EnumType.STRING)
    private TypeDocument type;

    @ManyToOne
    @JoinColumn(name = "dossier_id")
    private Dossier dossier;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

}
