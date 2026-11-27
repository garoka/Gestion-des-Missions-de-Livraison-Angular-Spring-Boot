package tn.validation.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import tn.validation.Entity.Mission;
import tn.validation.Entity.chauffeur;

import java.time.LocalDateTime;
import java.util.List;

public interface MissionRepo extends JpaRepository<Mission, Long> {
    Mission findByIdMission(Long idMission);
    @Query("SELECT m FROM Mission m WHERE m.EtatMission = false")
    List<Mission> findAvailableMissions();
   @Query("SELECT m FROM Mission m WHERE m.chauffeur = :chauffeur")
    List<Mission> findHistoriqueMissions(chauffeur chauffeur);
   @Query("SELECT m FROM Mission m WHERE  m.EtatMission = false AND m.dateFinMission < :currentDate")
    List<Mission> findMissionsTrack(LocalDateTime currentDate);
}
