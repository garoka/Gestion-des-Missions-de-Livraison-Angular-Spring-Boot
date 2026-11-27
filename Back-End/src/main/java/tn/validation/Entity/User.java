package tn.validation.Entity;
import com.fasterxml.jackson.annotation.JsonAutoDetect;
import jakarta.persistence.*;
import lombok.*;
import java.io.Serializable;
@Entity
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@JsonAutoDetect(fieldVisibility = JsonAutoDetect.Visibility.ANY)

public class User implements  Serializable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_user")
    private Long idUser; // Clé primaire
    @Column(name = "keycloak_id")
    private String keycloakId;

    // + getter/setter
    public String getKeycloakId() {
        return keycloakId;
    }

    public void setKeycloakId(String keycloakId) {
        this.keycloakId = keycloakId;
    }

    private String nomUser;
    private String emailUser;
    private String numeroTelephone;
    private String passwordUser;

    public String getNomUser() {
        return nomUser;
    }

    public void setNomUser(String nomUser) {
        this.nomUser = nomUser;
    }

    public String getPasswordUser() {
        return passwordUser;
    }

    public String getNumeroTelephone() {
        return numeroTelephone;
    }

    public String getEmailUser() {
        return emailUser;
    }
}
