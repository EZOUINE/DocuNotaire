package ma.wafa.docunotaire.repository;
import ma.wafa.docunotaire.entity.Dossier;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface DossierRepository
        extends JpaRepository<Dossier ,Long> {
    List<Dossier> findByNotaireId (Long notaireId);
    boolean existsByCinClient(String cinClient);
}
