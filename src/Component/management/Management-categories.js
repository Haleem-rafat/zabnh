import React, { useState, useEffect } from "react";
import { Tab } from "semantic-ui-react";
import api from "../../api";
import { authAxios, axios } from "../../config/axios-config";
import useAxios from "../../lib/use-axios";
import ResponseError from "../common/response-error";
import ManagementCard from "./Management-card";
import ManagementModal from "./Management-model";
import icon2 from "../../../src/Assats/icon/claudy.svg";

const ManagementCategories = () => {
  const [forceReload, setForceReload] = React.useState(false);

  const { run, isLoading, isError, error, data } = useAxios({ data: [] });

  useEffect(() => {
    run(authAxios.get(api.categories.getAll + "?range[0]=0&range[1]=5"));
  }, [forceReload, run]);

  return (
    <Tab.Pane loading={isLoading}>
      {isError && <ResponseError error={error} />}
      <div className="   grid    md:mx-4 lg:grid-cols-3  md:grid-cols-2 grid-cols-1  md:gap-10  grid-rows-3 pt-4 bg-backgroundGray">
        {data.map((c) => (
          <div key={c?._id} className="md:my-0 mx-8 md:mx-0 my-4  ">
            <ManagementCard
              nam={c.name.ar}
              pic={c.image.url}
              id={c._id}
              title={" تعديل الفئة  "}
              namevalar={c.name.ar}
              namevalen={c.name.en}
              placeholderar={"تعديل الفئة "}
              placeholderen={"edit categories"}
              content={" تعديل الفئة  "}
              upload={"أدرج صورة"}
              endpont={api.categories.default + c._id}
              endpointimg={api.categories.categoriesimg + c._id}
              reload={() => setForceReload((p) => !p)}
            />
          </div>
        ))}
        <div className="md:my-0 md:pb-8 pb-4  my-4 md:mx-auto mx-8  ">
          <ManagementModal
            text={"إضافة فئة جديدة +"}
            title={"إضافة فئة جديدة"}
            placeholderar={"إضافة فئة جديدة"}
            placeholderen={"add new categories  "}
            content={"إضافة فئة جديدة"}
            upload={"أدرج صورة"}
            icon={icon2}
            endpont={api.categories.default}
            reload={() => setForceReload((p) => !p)}
          />
        </div>
      </div>
    </Tab.Pane>
  );
};

export default ManagementCategories;
