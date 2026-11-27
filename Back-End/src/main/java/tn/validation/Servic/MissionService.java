package tn.validation.Servic;

import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;
import tn.validation.Entity.Mission;
import tn.validation.Repository.MissionRepo;
import tn.validation.Repository.chauffeurRepo;
import tn.validation.Entity.chauffeur;

import java.time.LocalDateTime;
import java.util.List;
import java.util.logging.Logger;


@Service
public class MissionService implements Servic<Mission> {
    @Autowired
    private MissionRepo missionRepo;

    @Autowired
    private chauffeurRepo chauffeurRepo;
    @Override
    public Mission add(Mission entity) {
        return missionRepo.save(entity);
    }
    @Override
    public Mission retrieve(Long id) {
        return missionRepo.findById(id).orElse(null);
    }
    @Override
    public java.util.List retrieveAll() {
        return missionRepo.findAll();
    }
    @Override
    public void remove(Long id) {
        missionRepo.deleteById(id);
    }
    public void affectemissionAChauffeur(Long missionId, Long chauffeurId) {
        Mission mission = missionRepo.findById(missionId)
                .orElseThrow(() -> new RuntimeException("Mission introuvable"));
        chauffeur chauffeur = chauffeurRepo.findById(chauffeurId)
                .orElseThrow(() -> new RuntimeException("Chauffeur introuvable"));
        mission.setChauffeur(chauffeur);
        chauffeur.setEtatChauffeur(true);
        mission.setEtatMission(true);
    }
    public void terminerMission(Long missionId) {
        Mission mission = missionRepo.findById(missionId)
                .orElseThrow(() -> new RuntimeException("Mission introuvable"));
        chauffeur chauffeur = mission.getChauffeur();
        if (chauffeur != null) {
            chauffeur.setEtatChauffeur(false);
            chauffeurRepo.save(chauffeur);
        }
        mission.setEtatMission(true);
        missionRepo.save(mission);
    }
    public List<Mission> retrieveAllfalase() {
        return missionRepo.findAvailableMissions();
    }
    public List<Mission> getHistoriqueMissions(Long id) {
        chauffeur chauffeur = chauffeurRepo.findById(id)
                .orElseThrow(() -> new RuntimeException("Chauffeur introuvable"));
        return missionRepo.findHistoriqueMissions(chauffeur);
    }
    @Scheduled(cron = "0 30 14 * * *")
    public void checkMissionsTrack() {
        LocalDateTime now = LocalDateTime.now();
        List<Mission> missionsEnRetard = missionRepo.findMissionsTrack(now);
    }
}
