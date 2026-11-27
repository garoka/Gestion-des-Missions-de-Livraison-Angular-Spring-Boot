package tn.validation.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import tn.validation.Entity.User;

public interface UserRepo extends JpaRepository<User, Long> {
    @Query("SELECT m FROM User m WHERE m.emailUser = :email AND m.passwordUser = :password")
    User findByUsernameAndPassword(String email, String password);
    // Repository : on récupère juste l'utilisateur par email
    @Query("SELECT m FROM User m WHERE m.emailUser = :email")
    User findByEmail(String email);
}
