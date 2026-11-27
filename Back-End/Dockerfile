FROM ubuntu:latest
LABEL authors="Copta"

WORKDIR /build

# Copier les fichiers Maven
COPY pom.xml .
COPY src ./src

# Compiler l'application
RUN mvn clean package -DskipTests

# Image finale
FROM eclipse-temurin:21-jre

WORKDIR /app

# Copier le JAR depuis l'étape de build
COPY --from=build /build/target/*.jar app.jar

# Exposer le port
EXPOSE 8080


ENTRYPOINT ["top", "-b"]