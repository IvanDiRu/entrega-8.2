export type Especialidad = "Medico de familia" | "Pediatra" | "Cardiólogo";

export interface Pacientes {
  id: number;
  nombre: string;
  apellidos: string;
  sexo: string;
  temperatura: number;
  frecuenciaCardiaca: number;
  especialidad: Especialidad;
  edad: number;
}

// Datos iniciales
export const pacientes: Pacientes[] = [
  { id: 1, nombre: "John", apellidos: "Doe", sexo: "Male", temperatura: 36.8, frecuenciaCardiaca: 80, especialidad: "Medico de familia", edad: 44 },
  { id: 2, nombre: "Jane", apellidos: "Doe", sexo: "Female", temperatura: 36.8, frecuenciaCardiaca: 70, especialidad: "Medico de familia", edad: 43 },
  { id: 3, nombre: "Junior", apellidos: "Doe", sexo: "Male", temperatura: 36.8, frecuenciaCardiaca: 90, especialidad: "Pediatra", edad: 8 },
  { id: 4, nombre: "Mary", apellidos: "Wien", sexo: "Female", temperatura: 36.8, frecuenciaCardiaca: 120, especialidad: "Medico de familia", edad: 20 },
  { id: 5, nombre: "Scarlett", apellidos: "Somez", sexo: "Female", temperatura: 36.8, frecuenciaCardiaca: 110, especialidad: "Cardiólogo", edad: 30 },
  { id: 6, nombre: "Brian", apellidos: "Kid", sexo: "Male", temperatura: 39.8, frecuenciaCardiaca: 80, especialidad: "Pediatra", edad: 11 }
];

// Apartado 1a: pacientes de Pediatría
export const obtenPacientesAsignadosAPediatria = (pacientes: Pacientes[]): Pacientes[] =>
  pacientes.filter(p => p.especialidad === "Pediatra");

// Apartado 1b: pediatría menores de 10 años
export const obtenPacientesAsignadosAPediatriaYMenorDeDiezAnios = (pacientes: Pacientes[]): Pacientes[] =>
  pacientes.filter(p => p.especialidad === "Pediatra" && p.edad < 10);

// Apartado 2: activar protocolo de urgencia
export const activarProtocoloUrgencia = (pacientes: Pacientes[]): boolean =>
  pacientes.some(p => p.frecuenciaCardiaca > 100 && p.temperatura > 39);

// Apartado 3: reasignar pacientes de pediatría a médico de familia
export const reasignaPacientesAMedicoFamilia = (pacientes: Pacientes[]): Pacientes[] =>
  pacientes.map(p => p.especialidad === "Pediatra" ? { ...p, especialidad: "Medico de familia" } : p);

// Apartado 4: comprobar si hay pacientes de pediatría
export const HayPacientesDePediatria = (pacientes: Pacientes[]): boolean =>
  pacientes.some(p => p.especialidad === "Pediatra");

// Apartado 5 (opcional): contar pacientes por especialidad
export interface NumeroPacientesPorEspecialidad {
  medicoDeFamilia: number;
  pediatria: number;
  cardiologia: number;
}

export const cuentaPacientesPorEspecialidad = (pacientes: Pacientes[]): NumeroPacientesPorEspecialidad => {
  return pacientes.reduce<NumeroPacientesPorEspecialidad>((acc, p) => {
    if (p.especialidad === "Medico de familia") acc.medicoDeFamilia++;
    if (p.especialidad === "Pediatra") acc.pediatria++;
    if (p.especialidad === "Cardiólogo") acc.cardiologia++;
    return acc;
  }, { medicoDeFamilia: 0, pediatria: 0, cardiologia: 0 });
};
