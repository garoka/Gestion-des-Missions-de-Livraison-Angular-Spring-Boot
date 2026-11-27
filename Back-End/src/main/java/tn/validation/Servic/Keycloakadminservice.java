package tn.validation.Servic;

import jakarta.annotation.PostConstruct;
import jakarta.ws.rs.core.Response;
import org.keycloak.admin.client.Keycloak;
import org.keycloak.admin.client.KeycloakBuilder;
import org.keycloak.admin.client.resource.UsersResource;
import org.keycloak.representations.idm.CredentialRepresentation;
import org.keycloak.representations.idm.UserRepresentation;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;

@Service
public class Keycloakadminservice  {

    @Value("${keycloak.admin.server-url}")
    private String serverUrl;

    @Value("${keycloak.admin.realm}")
    private String realm;

    @Value("${keycloak.admin.client-id}")
    private String clientId;

    @Value("${keycloak.admin.client-secret}")
    private String clientSecret;

    private Keycloak keycloak;

    @PostConstruct
    public void init() {
        keycloak = KeycloakBuilder.builder()
                .serverUrl(serverUrl)
                .realm(realm)
                .clientId(clientId)
                .clientSecret(clientSecret)
                .grantType("client_credentials")
                .build();
    }

    /**
     * Crée un utilisateur dans Keycloak.
     * @return l'ID Keycloak (UUID) du user créé
     */
    public String createUser(String nom, String email, String telephone, String password) {
        UsersResource usersResource = keycloak.realm(realm).users();

        // Vérifie si l'email existe déjà
        List<UserRepresentation> existing = usersResource.searchByEmail(email, true);
        if (!existing.isEmpty()) {
            throw new RuntimeException("Un utilisateur avec cet email existe déjà.");
        }

        UserRepresentation user = new UserRepresentation();
        user.setUsername(email); // ou un username séparé si tu préfères
        user.setEmail(email);
        user.setFirstName(nom);
        user.setLastName(nom);
        user.setEnabled(true);
        user.setEmailVerified(true); // true pour éviter le blocage "Account is not fully set up"
        user.setRequiredActions(Collections.emptyList()); // pas d'action requise

        // Attribut custom pour stocker le numéro de téléphone (optionnel)
        user.setAttributes(Collections.singletonMap("telephone", Collections.singletonList(telephone)));

        Response response = usersResource.create(user);

        if (response.getStatus() != 201) {
            String errorBody = response.readEntity(String.class);
            response.close();
            throw new RuntimeException("Erreur création Keycloak: " + response.getStatus() + " - " + errorBody);
        }

        // Récupère l'ID généré depuis le header Location
        String userId = extractUserIdFromLocation(response);
        response.close();

        // Définit le mot de passe (non temporaire)
        CredentialRepresentation credential = new CredentialRepresentation();
        credential.setType(CredentialRepresentation.PASSWORD);
        credential.setValue(password);
        credential.setTemporary(false);

        usersResource.get(userId).resetPassword(credential);

        return userId;
    }

    private String extractUserIdFromLocation(Response response) {
        String location = response.getLocation().getPath();
        return location.substring(location.lastIndexOf('/') + 1);
    }
}