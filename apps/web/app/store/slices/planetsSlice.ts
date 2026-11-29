import { getPlanetaryPositions } from "@/api/getPlanetaryPositions";
import { initialAngles } from "@/app/constants/initialAngles";
import { getPlanetAngles } from "@/app/utils/getPlanetAngles";
import {
  createAsyncThunk,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

type PlanetsState = {
  angles: Record<string, number>;
  status: "idle" | "loading" | "succeeded" | "failed";
  error: string | null;
};

const initialState: PlanetsState = {
  angles: initialAngles,
  status: "idle",
  error: null,
};

type SetPlanetAnglePayload = {
  id: string;
  angle: number;
};

export const fetchPlanetaryPositions = createAsyncThunk(
  "planets/fetchPlanetaryPositions",
  async () => {
    const data = await getPlanetaryPositions();

    return getPlanetAngles(data);
  },
);

const planetsSlice = createSlice({
  name: "planets",
  initialState,
  reducers: {
    setPlanetAngle: (state, action: PayloadAction<SetPlanetAnglePayload>) => {
      const { id, angle } = action.payload;

      state.angles[id] = angle;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers(builder) {
    builder.addCase(fetchPlanetaryPositions.pending, (state) => {
      state.status = "loading";
      state.error = null;
    });

    builder.addCase(fetchPlanetaryPositions.fulfilled, (state, action) => {
      state.angles = action.payload;
      state.status = "succeeded";
      state.error = null;
    });

    builder.addCase(fetchPlanetaryPositions.rejected, (state, action) => {
      state.status = "failed";
      state.error = action.error.message ?? "Unknown error";
    });
  },
});

export const { setPlanetAngle, clearError } = planetsSlice.actions;

export default planetsSlice.reducer;
