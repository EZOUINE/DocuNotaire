package ma.wafa.docunotaire.service;
import ma.wafa.docunotaire.dto.DossierRequestDto;
import ma.wafa.docunotaire.dto.DossierResponseDto;
import java.util.List;


public interface DossierService {

    DossierResponseDto creerDossier(DossierRequestDto dto);
    List<DossierResponseDto> getDossiers();
    List<DossierResponseDto> getDossiersByNotaire(Long notaireId);
    DossierResponseDto getDossierById(Long id);
    void supprimerDossier(Long id);
    DossierResponseDto modifierDossier(Long id,DossierRequestDto dto);
    List<DossierResponseDto> rechercheDossiers(String query);


}
