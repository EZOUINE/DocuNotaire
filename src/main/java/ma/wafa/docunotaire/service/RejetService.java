package ma.wafa.docunotaire.service;
import ma.wafa.docunotaire.dto.RejetRequestDto;
import ma.wafa.docunotaire.dto.RejetResponseDto;
import java.util.List;



public interface RejetService {
    RejetResponseDto creerRejet(RejetRequestDto dto, Long documentId, Long chargeActesId);
    List<RejetResponseDto> getRejectsByDocumentId(Long documentId);

}
