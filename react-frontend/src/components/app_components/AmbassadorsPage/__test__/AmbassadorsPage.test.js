import React from "react";
import { render, screen } from "@testing-library/react";

import AmbassadorsPage from "../AmbassadorsPage";
import { MemoryRouter } from "react-router-dom";
import "@testing-library/jest-dom";
import { init } from "@rematch/core";
import { Provider } from "react-redux";
import * as models from "../../../../models";

test("renders ambassadors page", async () => {
    const store = init({ models });
    render(
        <Provider store={store}>
            <MemoryRouter>
                <AmbassadorsPage />
            </MemoryRouter>
        </Provider>
    );
    expect(screen.getByRole("ambassadors-datatable")).toBeInTheDocument();
    expect(screen.getByRole("ambassadors-add-button")).toBeInTheDocument();
});
