package ma.wafa.docunotaire.entity;
import jakarta.persistence.*;
import lombok.Data;
import ma.wafa.docunotaire.enums.StatutDossier;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Data
@Entity
@Table(name = "dossiers")

public class Dossier {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String reference;
    private String nomClient;
    private String cinClient;
    private double montantCredit;

    @Enumerated(EnumType.STRING)
    private StatutDossier statut;

    @ManyToOne
    @JoinColumn(name = "notaire_id")
    private Utilisateur notaire;

    @OneToMany(mappedBy = "dossier", fetch=FetchType.EAGER)
    private List<Document> documents = new ArrayList<>();

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @PostPersist
    public void genererReference(){
        String annee = String.valueOf(LocalDateTime.now().getYear());
        this.reference = "WI-" + annee+ "-" + String.format("%02d",this.id);
    }

}
