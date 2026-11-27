package tn.validation.Controller;

import jakarta.annotation.PostConstruct;
import org.keycloak.authorization.client.AuthzClient;
import org.keycloak.representations.AccessTokenResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

import tn.validation.Dto.LoginRequest;
import tn.validation.Entity.User;
import tn.validation.Servic.Keycloakadminservice;
import tn.validation.Servic.user;

@RestController
@RequestMapping("/api/user")
@CrossOrigin(origins = "http://localhost:4200", methods = {
        RequestMethod.GET, RequestMethod.POST, RequestMethod.PUT, RequestMethod.DELETE
})
public class ControllerUser {

    // Client dédié au LOGIN uniquement (Direct Access Grants)
    private AuthzClient authzClient;

    @PostConstruct
    public void init() {
        // charge automatiquement src/main/resources/keycloak.json
        authzClient = AuthzClient.create();
    }

    private final user userService;
    private final Keycloakadminservice keycloakAdminService; // gère lui-même son propre client Admin

    public ControllerUser(user userService, Keycloakadminservice keycloakAdminService) {
        this.userService = userService;
        this.keycloakAdminService = keycloakAdminService;
    }

    // ============ SIGN UP : crée dans Keycloak PUIS en base MySQL ============
    @PostMapping("/add")
    public ResponseEntity<?> addUser(@RequestBody User user) {
        try {
            String keycloakId = keycloakAdminService.createUser(
                    user.getNomUser(),
                    user.getEmailUser(),
                    user.getNumeroTelephone(),
                    user.getPasswordUser()
            );

            user.setKeycloakId(keycloakId);
            User savedUser = userService.add(user);

            return ResponseEntity.ok(savedUser);

        } catch (RuntimeException e) {
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/{id}")
    public User getUser(@PathVariable Long id) {
        return userService.retrieve(id);
    }

    @GetMapping("/all")
    public List<User> getAllUsers() {
        return userService.retrieveAll();
    }

    @DeleteMapping("/{id}")
    public void deleteUser(@PathVariable Long id) {
        userService.remove(id);
    }

    // ============ LOGIN via Keycloak (Direct Access Grants) ============
    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        try {
            AccessTokenResponse response = authzClient.obtainAccessToken(
                    request.getEmail(), request.getPassword());

            return ResponseEntity.ok(Map.of(
                    "access_token", response.getToken(),
                    "refresh_token", response.getRefreshToken(),
                    "expires_in", response.getExpiresIn()
            ));
        } catch (Exception e) {
            e.printStackTrace(); // à retirer en prod
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(Map.of("error", "Identifiants invalides"));
        }
    }
}