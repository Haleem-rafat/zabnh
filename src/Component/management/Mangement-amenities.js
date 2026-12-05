import React, { useEffect } from "react";
import api from "../../api";
import { authAxios } from "../../config/axios-config";
import useAxios from "../../lib/use-axios";
import ManagementCard from "./Management-card";
import icon from "../../../src/Assats/icon/claudy.svg";

import { Tab } from "semantic-ui-react";
import ResponseError from "../common/response-error";
import ManagementModalAmentities from "./Mangement-model-amenties";

const MangementAmenities = () => {
  const [forceReload, setForceReload] = React.useState(false);
  const { run, isLoading, isError, error, data } = useAxios({ data: [] });

  useEffect(() => {
    run(authAxios.get(api.amenities.default + "?range[0]=0&range[1]=50x"));
  }, [forceReload, run]);

  return (
    <Tab.Pane loading={isLoading}>
      {isError && <ResponseError error={error} />}

      <div className="   grid    md:mx-4 lg:grid-cols-3  md:grid-cols-2 grid-cols-1  md:gap-10  grid-rows-3 pt-4 bg-backgroundGray">
        {data.map((c) => (
          <div key={c._id} className="md:my-0 mx-8 md:mx-0 my-4 ">
            <ManagementCard
              nam={c.name.ar}
              logo={c.icon}
              id={c._id}
              title={"تعديل وسائل الراحة"}
              placeholderar={"  تعديل  وسائل راحة "}
              placeholderen={"edit amenities title"}
              namevalar={c.name.ar}
              namevalen={c.name.en}
              content={" تعديل وسائل راحة "}
              cond={"acr"}
              endpont={api.amenities.default + c._id}
              reload={() => setForceReload((p) => !p)}
            />
          </div>
        ))}
        <div className="md:my-0 my-4 md:mx-auto mx-8">
          <ManagementModalAmentities
            text={"  إضافة وسائل الراحة +"}
            title={"إضافة وسائل الراحة"}
            placeholderar={"عنوان وسائل الراحة"}
            placeholderen={"add amenities title "}
            content={" إضافة وسائل راحة جديدة"}
            upload={"ادرج رمز"}
            icon={icon}
            endpont={api.amenities.default}
            reload={() => setForceReload((p) => !p)}
          />
        </div>
      </div>
    </Tab.Pane>
  );
};

export default MangementAmenities;
