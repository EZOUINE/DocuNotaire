package ma.wafa.docunotaire.service;
import ma.wafa.docunotaire.dto.DocumentRequestDto;
import ma.wafa.docunotaire.dto.DocumentResponseDto;
import java.util.List;


public interface DocumentService {
      DocumentResponseDto ajouterDocument(DocumentRequestDto dto);
      List<DocumentResponseDto> getDocumentsByDossier(Long dossierId);
      DocumentResponseDto getDocumentById(Long id);
      DocumentResponseDto validerDocument(Long id);
      DocumentResponseDto rejeterDocument(Long id);
      void supprimerDocument(Long id);
}
