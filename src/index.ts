import {
  pacientes,
  obtenPacientesAsignadosAPediatria,
  obtenPacientesAsignadosAPediatriaYMenorDeDiezAnios,
  activarProtocoloUrgencia,
  reasignaPacientesAMedicoFamilia,
  HayPacientesDePediatria,
  cuentaPacientesPorEspecialidad
} from "./pacientes";

// Apartado 1
console.log("Pacientes asignados a pediatría:", obtenPacientesAsignadosAPediatria(pacientes));
console.log("Pacientes pediatría menores de 10 años:", obtenPacientesAsignadosAPediatriaYMenorDeDiezAnios(pacientes));

// Apartado 2
console.log("¿Activar protocolo de urgencia?", activarProtocoloUrgencia(pacientes));

// Apartado 3
console.log("Reasignar pacientes pediatría a médico de familia:", reasignaPacientesAMedicoFamilia(pacientes));

// Apartado 4
console.log("¿Hay pacientes de pediatría?", HayPacientesDePediatria(pacientes));

// Apartado 5 (opcional)
console.log("Número de pacientes por especialidad:", cuentaPacientesPorEspecialidad(pacientes));
