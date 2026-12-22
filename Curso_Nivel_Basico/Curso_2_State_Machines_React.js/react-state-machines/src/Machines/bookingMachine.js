import { createMachine, assign } from "xstate";
import { fetchCountries, fallbackCountries } from "../Utils/api";

const fillCountries = {
  initial: "loading",
  states: {
    loading: {
      invoke: {
        id: "getCountries",
        src: () => fetchCountries(),
        onDone: {
          target: "success",
          actions: assign({
            countries: (context, event) => event.data,
            error: "",
          }),
        },
        onError: {
          target: "failure",
          actions: assign({
            countries: fallbackCountries,
            error:
              "No se pudo consultar la lista en línea; se muestran países disponibles.",
          }),
        },
      },
    },
    success: {},
    failure: {
      on: {
        RETRY: { target: "loading" },
      },
    },
  }
};

const bookingMachine = createMachine(
  {
    id: "buy plane tickets",
    initial: "initial",
    context: {
      passengers: [],
      selectedCountry: "",
      countries: [],
      error: '',
    },
    states: {
      initial: {
        on: {
          START: {
            target: "search",
            actions: "cleanContext",
          },
        },
      },
      search: {
        on: {
          CONTINUE: {
            target: "passengers",
            actions: assign({
              selectedCountry: (context, event) => event.selectedCountry,
            }),
          },
          CANCEL: {
            target: "initial",
            actions: "cleanContext",
          },
        },
        ...fillCountries,
      },
      tickets: {
        after: {
          5000: {
            target: "initial",
            actions: "cleanContext",
          },
        },
        on: {
          FINISH: {
            target: "initial",
            actions: "cleanContext",
          },
        },
      },
      passengers: {
        on: {
          DONE: {
            target: "tickets",
            guard: "hasPassenger",
          },
          CANCEL: {
            target: "initial",
            actions: "cleanContext",
          },
          ADD: {
            target: "passengers",
            actions: assign((context, event) => ({
              passengers: [...context.passengers, event.newPassenger],
            })),
          },
        },
      },
    },
  },
  {
    actions: {
      cleanContext: assign({
        selectedCountry: "",
        passengers: [],
      }),
    },
    guards: {
      hasPassenger: (context) => context.passengers.length > 0,
    },
  }
);

export default bookingMachine;
