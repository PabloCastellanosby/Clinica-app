FROM maven:3.9-eclipse-temurin-17 AS build
WORKDIR /workspace

COPY pom.xml .
COPY clinica-entities/pom.xml clinica-entities/pom.xml
COPY clinica-usecases/pom.xml clinica-usecases/pom.xml
COPY clinica-interface-adapters/pom.xml clinica-interface-adapters/pom.xml
COPY clinica-frameworks-drivers/pom.xml clinica-frameworks-drivers/pom.xml
COPY clinica-api/pom.xml clinica-api/pom.xml
RUN mvn -B -ntp -pl clinica-api -am dependency:go-offline

COPY clinica-entities/src clinica-entities/src
COPY clinica-usecases/src clinica-usecases/src
COPY clinica-interface-adapters/src clinica-interface-adapters/src
COPY clinica-frameworks-drivers/src clinica-frameworks-drivers/src
COPY clinica-api/src clinica-api/src
ENV CLINICA_DB_KIND=mariadb
RUN mvn -B -ntp -pl clinica-api -am package -DskipTests

FROM eclipse-temurin:17-jre
WORKDIR /work
COPY --from=build --chown=1001:0 /workspace/clinica-api/target/quarkus-app/ ./
USER 1001
EXPOSE 8080
ENV QUARKUS_HTTP_HOST=0.0.0.0
ENV CLINICA_DB_KIND=mariadb
ENTRYPOINT ["java", "-jar", "quarkus-run.jar"]
