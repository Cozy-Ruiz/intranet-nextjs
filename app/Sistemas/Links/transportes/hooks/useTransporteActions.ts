import type { Dispatch, SetStateAction } from "react";
import type { RelacionSalidaDetalle, Transporte } from "../types/transportes";

export function useTransporteActions(
    selectedTransporte: Transporte | null,
    setSelectedTransporte: Dispatch<SetStateAction<Transporte | null>>,
    setSelectedRelacionSalida: Dispatch<SetStateAction<RelacionSalidaDetalle | null>>,
    setShowTransporteForm: Dispatch<SetStateAction<boolean>>,
    setPlaca: Dispatch<SetStateAction<string>>,
    setOperador: Dispatch<SetStateAction<string>>,
    setPedimento: Dispatch<SetStateAction<string>>,
    setPedimentos: Dispatch<SetStateAction<string[]>>,
    setShowDetalleTransporte: Dispatch<SetStateAction<boolean>>,
    setShowEditTransporteForm: Dispatch<SetStateAction<boolean>>,
    setShowUnidadForm: Dispatch<SetStateAction<boolean>>,
    setShowOperadorForm: Dispatch<SetStateAction<boolean>>,
    setUnidad: Dispatch<SetStateAction<string>>,
    setNombres: Dispatch<SetStateAction<string>>,
    setApellidoPaterno: Dispatch<SetStateAction<string>>,
    setApellidoMaterno: Dispatch<SetStateAction<string>>,
    fetchTransportes: (fecha: string) => Promise<void>,
    fetchOperadores: () => Promise<void>,
    fetchUnidades: () => Promise<void>,
    fecha: string,
) {
    

    const fetchRelacionSalida = async (relacionSalida: string) => {
        try {
            const res = await fetch(`/api/Doda/${relacionSalida}`);
            if (!res.ok) {
                throw new Error(`Error HTTP: ${res.status}`);
            }
            const data = await res.json() as RelacionSalidaDetalle;
            setSelectedRelacionSalida(data);
        } catch (err) {
            console.error(err);
        }
    };

    // Transportes
    const fetchTransporteById = async (id: number | string) => {
        const res = await fetch(`/api/CartaPorte/transportes/${id}`);
        const data = await res.json() as Transporte;
        //console.log(`Transporte ${id}:`, data);
        setSelectedTransporte(data);
        console.log(`selectedTransporte :`, selectedTransporte);
    };

    const handleAddEstatusTransporte = async (id: number, estatus: string, foto: File | null ) => {
        try {

            const formData = new FormData();
            formData.append("xn_id", String(id));
            formData.append("xt_estatus", estatus);
            formData.append("xt_usuario", "cozy");
            if (foto) {
                formData.append("foto", foto);
            }

            const res = await fetch("/api/estatus_transportes", {
                method: "POST",
                body: formData,
            });

            if (!res.ok) throw new Error("Error al agregar estatus de transporte " + res.status);
            
            fetchTransporteById(id);
            fetchTransportes(fecha);
        } catch (err) {
            console.error(err);
        }
    };
    
    
    const handleAddTransporte = async (placa: string, operador: string, pedimentos: string[]) => {
        try {
            const res = await fetch("/api/transportes", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                xt_placa: placa,
                xt_operador: operador,
                pedimentos: pedimentos,
                xt_usuario: "cozy",
                }),
            });

            if (!res.ok) throw new Error("Error al agregar transporte " + res.status);
            const newTransporte = await res.json() as { transporte: Transporte };

            setSelectedTransporte(newTransporte.transporte);
            setShowTransporteForm(false);
            //fetchTransportes();
            setPlaca("");
            setOperador("");
            setPedimento("");
            setPedimentos([]);
        } catch (err) {
            console.error(err);
        }
    };

    const handleAddPedimentosTransporte = async (xn_id: number, pedimentos: string[]) => {
        try {
        const res = await fetch(`/api/transportes/${xn_id}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ xn_id, pedimentos, xt_usuario: "cozy" }),
        });

        if (!res.ok) throw new Error("Error al registrar pedimentos al transporte " + res.status);
        await res.json();

        if (selectedTransporte) {
            fetchTransporteById(selectedTransporte.xn_id);
        }
        //fetchTransportes();
        setShowTransporteForm(false);
        setPlaca("");
        setOperador("");
        setPedimento("");
        setPedimentos([]);
        } catch (err) {
        console.error(err);
        }
    };
    

    const handleDeletePedimentoTransporte = async (
        xn_id: number,
        xt_referencia: string,
        xt_pedimento: string
    ) => {
        const isConfirmed = window.confirm(`¿Estás seguro de que deseas eliminar el pedimento del transporte?`);
        if (!isConfirmed) return;

        try {
            const res = await fetch(
                `/api/pedimentos?xn_id=${xn_id}&xt_referencia=${xt_referencia}&xt_pedimento=${xt_pedimento}`,
                {
                method: "DELETE",
                }
            );

            if (!res.ok) throw new Error("Error al eliminar pedimento de transporte");

            console.log("pedimento eliminado correctamente de transporte");
            console.log(xn_id);

            fetchTransporteById(xn_id);

        } catch (err) {
            console.error(err);
        }
    };

    //Unidades
    const handleAddUnidad = async ( placa: string, unidad: string) => {
        try {
            const res = await fetch("/api/unidades", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ xt_placa: placa, xt_unidad: unidad, xt_usuario: 'cozy'/*userData.xt_usuario*/ }),
            });
    
            if (!res.ok) throw new Error("Error al agregar unidad");
            await res.json();
            
            fetchUnidades();
            setPlaca("");
            setUnidad("");
            
        } catch (err) {
            console.error(err);
        }
    
    };
    
    const handleDeleteUnidad = async( placa: string ) => {
    
        const isConfirmed = window.confirm(`¿Estás seguro de que deseas eliminar la unidad con placa ${placa}?`);
    
        if (!isConfirmed) return; // Si el usuario cancela, no hace nada
    
        try {
            const res = await fetch(`/api/unidades?xt_placa=${placa}`, {
                method: "DELETE",
            });
    
            if (!res.ok) throw new Error("Error al eliminar unidad");
    
            console.log("Unidad eliminada correctamente");
            fetchUnidades();
    
        } catch (err) {
            console.error(err);
        }
    };

    //Operadores
    const handleAddOperador = async ( nombres: string, apellidoPaterno: string, apellidoMaterno: string) => {
        try {
            const res = await fetch("/api/operadores", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ xt_operador: `${nombres} ${apellidoPaterno} ${apellidoMaterno}`, xt_usuario: 'cozy'/*userData.xt_usuario*/ }),
            });
    
            if (!res.ok) throw new Error("Error al agregar operador");
            await res.json();
            
            fetchOperadores();
            setOperador("");
            
        } catch (err) {
            console.error(err);
        }
    
    };
    
    const handleDeleteOperador = async( operador: string ) => {
    
        const isConfirmed = window.confirm(`¿Estás seguro que deseas eliminar el operador con el nombre ${operador}?`);
    
        if (!isConfirmed) return; // Si el usuario cancela, no hace nada
    
        try {
            const res = await fetch(`/api/operadores?xt_operador=${operador}`, {
                method: "DELETE",
            });
    
            if (!res.ok) throw new Error("Error al eliminar operador");
    
            console.log("Operador eliminado correctamente");
            fetchOperadores();
    
        } catch (err) {
            console.error(err);
        }
    };

    return {
        handleDeletePedimentoTransporte,
        handleAddTransporte,
        handleAddPedimentosTransporte,
        fetchTransporteById,
        fetchRelacionSalida,
        handleAddUnidad,
        handleDeleteUnidad,
        handleAddOperador,
        handleDeleteOperador,
        handleAddEstatusTransporte
    };
}
