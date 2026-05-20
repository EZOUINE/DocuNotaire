package ma.wafa.docunotaire.entity;
import jakarta.persistence.*;
import lombok.Data;
import ma.wafa.docunotaire.enums.MotifRejet;
import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "rejets")

public class Rejet {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Enumerated(EnumType.STRING)
    private MotifRejet motif;

    private String commentaire;

    @ManyToOne
    @JoinColumn(name = "document_id")
    private Document document;

    @ManyToOne
    @JoinColumn(name = "charge_actes_id")
    private Utilisateur chargeActes;

    private LocalDateTime createdAt;




}
