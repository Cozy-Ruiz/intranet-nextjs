export interface Pedimento {
    xn_referencia: string;
    xn_pedimento: string;
    xn_id?: number;
    xt_referencia?: string;
    xt_pedimento?: string;
}

export interface Transporte {
    xn_id: number;
    xt_placa: string;
    xt_operador: string;
    xd_fecha: string;
    pedimentos: Pedimento[];
    xt_transportista?: string;
    semaforo?: string;
    FECHA_SALIDA?: string;
    xt_usuarioRegistro?: string;
    estatus?: EstatusTransporte[];
    origen?: OrigenDestino;
    destino?: OrigenDestino;
    clientes?: ClienteTransporte[];
    referencias_pivote?: ReferenciaPivot[];
    relacion_salida?: RelacionSalida[];
}

export interface EstatusTransporte {
    xn_id: number;
    xt_estatus: string;
    xd_fecha: string;
}

export interface OrigenDestino {
    NOMREMITENTE?: string;
    NOMDESTINATARIO?: string;
    CALLE?: string;
    NUMEXT?: string;
    ALIAS?: string | null;
    FECHA_SALIDA?: string;
}

export interface ClienteTransporte {
    xt_rfc?: string;
    xt_nombre?: string;
    xt_rfc_cliente?: string;
    xt_nombre_cliente?: string;
    pedimentos?: PedimentoTransporte[];
}

export interface PedimentoTransporte {
    xn_id?: number;
    xt_referencia: string;
    xt_pedimento: string;
}

export interface ReferenciaPivot {
    REFERENCIA: string;
    CARTAPORTE?: string;
    FACTURA?: string;
}

export interface RelacionSalida {
    xt_relacion_salida: string;
    xt_placa?: string;
}

export interface RelacionSalidaDetalle {
    XT_RELACION_SALIDA: string;
    clientes?: ClienteTransporte[];
    referencias_pivote?: ReferenciaPivot[];
}

export interface Unidades {
    xt_placa: string;
    xt_unidad: string;
}

export interface Operadores {
    xt_operador: string;
}