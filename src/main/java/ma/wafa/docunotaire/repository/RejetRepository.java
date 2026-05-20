package ma.wafa.docunotaire.repository;
import ma.wafa.docunotaire.entity.Rejet;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RejetRepository
        extends JpaRepository<Rejet,Long> {
    List<Rejet> findByDocumentId(Long documentId);
}
