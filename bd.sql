-- MySQL Workbench Forward Engineering (ajustado)

SET @OLD_UNIQUE_CHECKS=@@UNIQUE_CHECKS, UNIQUE_CHECKS=0;
SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0;
SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='ONLY_FULL_GROUP_BY,STRICT_TRANS_TABLES,NO_ZERO_IN_DATE,NO_ZERO_DATE,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- -----------------------------------------------------
-- Schema irrigacao_programada
-- -----------------------------------------------------
CREATE SCHEMA IF NOT EXISTS `irrigacao_programada`
  DEFAULT CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE `irrigacao_programada`;

-- -----------------------------------------------------
-- Table Usuario
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `Usuario` (
  `Id` VARCHAR(36) NOT NULL,
  `Nome` VARCHAR(255) NOT NULL,
  `Email` VARCHAR(255) NOT NULL,
  `Hash` VARCHAR(255) NOT NULL,
  `DataCriacao` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `DataAtualizacao` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`Id`),
  UNIQUE INDEX `uk_usuario_email` (`Email`)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Table Controlador
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `Controlador` (
  `Id` VARCHAR(36) NOT NULL,
  `Nome` VARCHAR(100) NOT NULL,
  `Ativo` TINYINT(1) NOT NULL DEFAULT 1,
  `DataCriacao` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `DataAtualizacao` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `TipoAtivacao` SMALLINT NOT NULL,
  `ValorAtivacao` DECIMAL(10,2) NOT NULL,
  `IdUsuario` VARCHAR(36) NOT NULL,
  PRIMARY KEY (`Id`),
  INDEX `idx_controlador_usuario` (`IdUsuario`),
  CONSTRAINT `fk_controlador_usuario1`
    FOREIGN KEY (`IdUsuario`)
    REFERENCES `Usuario` (`Id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Table Agendamento
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `Agendamento` (
  `Id` VARCHAR(36) NOT NULL,
  `Tipo` SMALLINT NOT NULL,
  `FusoHorario` VARCHAR(64) NOT NULL DEFAULT 'America/Sao_Paulo',
  `DiasAtivacao` SMALLINT UNSIGNED NULL DEFAULT NULL,
  `HoraAtivacao` TIME NULL DEFAULT NULL,
  `DuracaoAtivacao` INT UNSIGNED NOT NULL DEFAULT 0,
  `Ativo` TINYINT(1) NOT NULL DEFAULT 1,
  `ProximaExecucao` DATETIME NULL DEFAULT NULL,
  `UltimaExecucao` DATETIME NULL DEFAULT NULL,
  `DataCriacao` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `DataAtualizacao` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `IdControlador` VARCHAR(36) NOT NULL,
  PRIMARY KEY (`Id`),
  INDEX `idx_agendamento_ativo_execucao` (`Ativo`, `ProximaExecucao`),
  INDEX `fk_agendamento_controlador1_idx` (`IdControlador`),
  CONSTRAINT `fk_agendamento_controlador1`
    FOREIGN KEY (`IdControlador`)
    REFERENCES `Controlador` (`Id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Table Log
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `Log` (
  `Id` VARCHAR(36) NOT NULL,
  `TipoAtivacao` SMALLINT NOT NULL,
  `Valor` TINYINT(1) NOT NULL,
  `Data` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  `IdControlador` VARCHAR(36) NOT NULL,
  PRIMARY KEY (`Id`),
  INDEX `fk_log_controlador1_idx` (`IdControlador`),
  CONSTRAINT `fk_log_controlador1`
    FOREIGN KEY (`IdControlador`)
    REFERENCES `Controlador` (`Id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Table Sensor
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `Sensor` (
  `Id` VARCHAR(36) NOT NULL,
  `Nome` VARCHAR(45) NOT NULL,
  `Tipo` SMALLINT NOT NULL,
  PRIMARY KEY (`Id`)
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

-- -----------------------------------------------------
-- Table ControladorSensor (N:N)
-- -----------------------------------------------------
CREATE TABLE IF NOT EXISTS `ControladorSensor` (
  `IdControlador` VARCHAR(36) NOT NULL,
  `IdSensor` VARCHAR(36) NOT NULL,
  PRIMARY KEY (`IdControlador`, `IdSensor`),
  INDEX `fk_controlador_has_sensores_sensores1_idx` (`IdSensor`),
  INDEX `fk_controlador_has_sensores_controlador1_idx` (`IdControlador`),
  CONSTRAINT `fk_controlador_has_sensores_controlador1`
    FOREIGN KEY (`IdControlador`)
    REFERENCES `Controlador` (`Id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION,
  CONSTRAINT `fk_controlador_has_sensores_sensores1`
    FOREIGN KEY (`IdSensor`)
    REFERENCES `Sensor` (`Id`)
    ON DELETE NO ACTION
    ON UPDATE NO ACTION
) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_unicode_ci;

-- Restore modes
SET SQL_MODE=@OLD_SQL_MODE;
SET FOREIGN_KEY_CHECKS=@OLD_FOREIGN_KEY_CHECKS;
SET UNIQUE_CHECKS=@OLD_UNIQUE_CHECKS;
