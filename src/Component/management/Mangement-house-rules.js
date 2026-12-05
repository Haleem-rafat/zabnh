import React, { useEffect } from "react";
import { Tab } from "semantic-ui-react";

import icon from "../../../src/Assats/icon/claudy.svg";

import api from "../../api";
import { authAxios } from "../../config/axios-config";
import useAxios from "../../lib/use-axios";
import ResponseError from "../common/response-error";
import ManagementCard from "./Management-card";
import ManagementModalAmentities from "./Mangement-model-amenties";

const MangementHouseRules = () => {
  const [forceReload, setForceReload] = React.useState(false);
  const { run, isLoading, isError, error, data } = useAxios({ data: [] });

  useEffect(() => {
    run(authAxios.get(api.rules.default + "?range[0]=0&range[1]=50"));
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
              title={"تعديل القواعد "}
              placeholderar={"  تعديل  القواعد  "}
              placeholderen={"edit house rules  title"}
              namevalar={c.name.ar}
              namevalen={c.name.en}
              content={" تعديل  القواعد "}
              cond={"acr"}
              endpont={api.rules.default + c._id}
              reload={() => setForceReload((p) => !p)}
            />
          </div>
        ))}
        <div className="md:my-0 my-4 md:mx-auto mx-8">
          <ManagementModalAmentities
            text={"  إضافة  قواعد الوحدة +"}
            title={"إضافة قاعدة جديدة"}
            placeholderar={"عنوان القاعدة "}
            placeholderen={"add house rules title "}
            content={"إضافة قاعدة"}
            upload={"ادرج رمز"}
            icon={icon}
            endpont={api.rules.default}
            reload={() => setForceReload((p) => !p)}
          />
        </div>
      </div>
    </Tab.Pane>
  );
};

export default MangementHouseRules;
