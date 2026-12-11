// Import Platform values from the Excel workbook into matching POS orders.
// Run from the POS project root: node import-platforms.cjs
require("dotenv").config();
const { Pool } = require("pg");

const mappings = [
  {
    "id": "ord_1ebc4b66-1e37-45b5-aa45-4bf90ce4c9d1",
    "order_number": "ORD-0002",
    "platform": "Facebook"
  },
  {
    "id": "ord_c16fb756-b0e3-4a07-82b8-9a6697b66d7b",
    "order_number": "ORD-0003",
    "platform": "Facebook"
  },
  {
    "id": "ord_e3b040ac-5041-4d06-9704-3e5987d5744a",
    "order_number": "ORD-0004",
    "platform": "Facebook"
  },
  {
    "id": "ord_5e41197f-0687-47da-9112-4c85a1563f4c",
    "order_number": "ORD-0005",
    "platform": "TikTok"
  },
  {
    "id": "ord_037257d0-9a1d-4d62-8c54-3a500e3850d6",
    "order_number": "ORD-0006",
    "platform": "Facebook"
  },
  {
    "id": "ord_ff2053fa-930a-4993-8845-0a562eacac95",
    "order_number": "ORD-0007",
    "platform": "Facebook"
  },
  {
    "id": "ord_a046e72a-57ae-4e4b-ba8c-13bbf57256bd",
    "order_number": "ORD-0008",
    "platform": "TikTok"
  },
  {
    "id": "ord_2b0d36f0-6dff-4333-833c-fcce3a3703c2",
    "order_number": "ORD-0009",
    "platform": "Facebook"
  },
  {
    "id": "ord_fccd9911-a81c-457c-9735-c2e551eb0eb6",
    "order_number": "ORD-0010",
    "platform": "Facebook"
  },
  {
    "id": "ord_d1df351e-d47c-4c30-a28c-4e3ed4307397",
    "order_number": "ORD-0012",
    "platform": "TikTok"
  },
  {
    "id": "ord_4a9dc7e5-7799-4595-b40e-f2f70ae0979b",
    "order_number": "ORD-0013",
    "platform": "TikTok"
  },
  {
    "id": "ord_7b1d76a0-0225-4b4d-b2c0-caa193971c88",
    "order_number": "ORD-0014",
    "platform": "TikTok"
  },
  {
    "id": "ord_4ac51491-024f-4a2d-8a5c-2fa99640368e",
    "order_number": "ORD-0015",
    "platform": "TikTok"
  },
  {
    "id": "ord_e0c4f3a4-d8a8-429e-8712-2225e7ad42d4",
    "order_number": "ORD-0016",
    "platform": "TikTok"
  },
  {
    "id": "ord_895e984c-3f7e-412d-b049-6e7f0d98c29d",
    "order_number": "ORD-0017",
    "platform": "TikTok"
  },
  {
    "id": "ord_1868f5c5-a9f0-4bb2-98f1-8aa1bc66c1c2",
    "order_number": "ORD-0018",
    "platform": "TikTok"
  },
  {
    "id": "ord_2ab94fbc-97a4-48e6-ad2a-167025f943f1",
    "order_number": "ORD-0019",
    "platform": "Telegram"
  },
  {
    "id": "ord_8a4ebe7f-914a-4fcc-9e2f-e90542c1d193",
    "order_number": "ORD-0020",
    "platform": "Telegram"
  },
  {
    "id": "ord_734ec19d-a8ea-4e2d-90c5-b74e2b5bf716",
    "order_number": "ORD-0021",
    "platform": "Telegram"
  },
  {
    "id": "ord_4caf5ded-a840-405e-8dc8-019ff5167c56",
    "order_number": "ORD-0022",
    "platform": "TikTok"
  },
  {
    "id": "ord_dfc7d3f5-831e-4d66-bc94-581609004fe4",
    "order_number": "ORD-0023",
    "platform": "Facebook"
  },
  {
    "id": "ord_436806ee-9579-4d16-98e2-1f225ef631ac",
    "order_number": "ORD-0024",
    "platform": "Telegram"
  },
  {
    "id": "ord_8cb336b2-7b26-4300-91ee-439ed02a7e23",
    "order_number": "ORD-0025",
    "platform": "TikTok"
  },
  {
    "id": "ord_9b9cdca1-89b0-4bb9-b812-63f127e6e334",
    "order_number": "ORD-0026",
    "platform": "TikTok"
  },
  {
    "id": "ord_8fe2be40-a2d0-4c71-824c-cdaa45381fc0",
    "order_number": "ORD-0027",
    "platform": "TikTok"
  },
  {
    "id": "ord_f7c76e22-ab04-47fe-8c36-af53b13c37ec",
    "order_number": "ORD-0028",
    "platform": "TikTok"
  },
  {
    "id": "ord_0c59b517-5df4-4462-ae79-e9fbe520a5f0",
    "order_number": "ORD-0029",
    "platform": "TikTok"
  },
  {
    "id": "ord_aad16eb1-394a-4538-b441-ff50dce07045",
    "order_number": "ORD-0030",
    "platform": "TikTok"
  },
  {
    "id": "ord_7e1a2f1d-1185-4aee-a57a-fe99eca22906",
    "order_number": "ORD-0031",
    "platform": "Telegram"
  },
  {
    "id": "ord_a430833e-8627-4f85-bfd9-ce76d8b156ca",
    "order_number": "ORD-0032",
    "platform": "TikTok"
  },
  {
    "id": "ord_ee9d69f5-7be9-4c25-8d33-38058dea9d23",
    "order_number": "ORD-0033",
    "platform": "Facebook"
  },
  {
    "id": "ord_df0876eb-0254-476e-a059-45670e931a6f",
    "order_number": "ORD-0034",
    "platform": "TikTok"
  },
  {
    "id": "ord_845c408a-f13c-461f-99db-a38da5488cf6",
    "order_number": "ORD-0035",
    "platform": "TikTok"
  },
  {
    "id": "ord_ea88f62b-8c09-49f4-94b4-1b4d1e04f8a5",
    "order_number": "ORD-0036",
    "platform": "Telegram"
  },
  {
    "id": "ord_0e65e519-7a91-4b12-9ef5-24023c680167",
    "order_number": "ORD-0037",
    "platform": "Telegram"
  },
  {
    "id": "ord_c5bb39b7-c642-427e-9bae-9c573f1d0611",
    "order_number": "ORD-0038",
    "platform": "TikTok"
  },
  {
    "id": "ord_e9a060ea-78fa-4b69-ad40-228906cf759a",
    "order_number": "ORD-0039",
    "platform": "Telegram"
  },
  {
    "id": "ord_69d9e1cd-a66b-408c-b64f-8bad431d1427",
    "order_number": "ORD-0040",
    "platform": "TikTok"
  },
  {
    "id": "ord_e34b05dc-81dc-42e1-8d3b-e12c95fd7963",
    "order_number": "ORD-0041",
    "platform": "TikTok"
  },
  {
    "id": "ord_6099f14d-d862-4cac-b7d1-e6bb660630cf",
    "order_number": "ORD-0042",
    "platform": "TikTok"
  },
  {
    "id": "ord_bca24abb-333a-4e70-89d9-7f092b76efd1",
    "order_number": "ORD-0044",
    "platform": "TikTok"
  },
  {
    "id": "ord_72e06442-fb3d-4571-b1c0-e03024235841",
    "order_number": "ORD-0045",
    "platform": "Telegram"
  },
  {
    "id": "ord_deb917c5-c4a1-482d-ad38-78213536310a",
    "order_number": "ORD-0046",
    "platform": "Facebook"
  },
  {
    "id": "ord_077660eb-a8af-40bc-bd58-a5b987ed1e11",
    "order_number": "ORD-0047",
    "platform": "Telegram"
  },
  {
    "id": "ord_afc39f62-d287-494e-8d66-c98bcba8c965",
    "order_number": "ORD-0048",
    "platform": "Telegram"
  },
  {
    "id": "ord_c6eb1d6e-0d89-44fe-a08a-28382efb5644",
    "order_number": "ORD-0049",
    "platform": "Facebook"
  },
  {
    "id": "ord_e0827039-966e-480f-89db-5d59891b5bf9",
    "order_number": "ORD-0050",
    "platform": "Telegram"
  },
  {
    "id": "ord_519d7809-8518-414d-8d0a-d7373c806b90",
    "order_number": "ORD-0051",
    "platform": "TikTok"
  },
  {
    "id": "ord_20135a93-5cc5-4c53-bd19-58e93fc1a4f2",
    "order_number": "ORD-0052",
    "platform": "Telegram"
  },
  {
    "id": "ord_12fbed95-09c9-49d7-a445-73eaf06d252b",
    "order_number": "ORD-0053",
    "platform": "Telegram"
  },
  {
    "id": "ord_b158663e-1e4b-4b57-a5b6-d904426f7c20",
    "order_number": "ORD-0054",
    "platform": "Telegram"
  },
  {
    "id": "ord_ff97ac04-9a00-4fb6-9ef0-75c203ccc77f",
    "order_number": "ORD-0055",
    "platform": "Telegram"
  },
  {
    "id": "ord_dcaab173-e0ad-4aac-b501-b0c808ebccf9",
    "order_number": "ORD-0056",
    "platform": "Telegram"
  },
  {
    "id": "ord_d12ce0b4-7915-4e4a-8d5a-214aebcc3a97",
    "order_number": "ORD-0057",
    "platform": "Facebook"
  },
  {
    "id": "ord_37d2fd14-763f-430f-94d4-4f5e25e6d79f",
    "order_number": "ORD-0058",
    "platform": "Telegram"
  },
  {
    "id": "ord_efc4bfb4-32c6-4e70-b021-21ba74addf99",
    "order_number": "ORD-0059",
    "platform": "TikTok"
  },
  {
    "id": "ord_c8638333-bafb-48a5-b9dd-1852c3178e27",
    "order_number": "ORD-0060",
    "platform": "TikTok"
  },
  {
    "id": "ord_c8e8a480-2e54-4956-bb82-4eea8da5ab1e",
    "order_number": "ORD-0061",
    "platform": "Telegram"
  },
  {
    "id": "ord_115820da-ccf9-4d39-946a-ed08b7d3e8ed",
    "order_number": "ORD-0062",
    "platform": "TikTok"
  },
  {
    "id": "ord_ac43ecee-1bf0-418b-b39f-b55d49d24915",
    "order_number": "ORD-0063",
    "platform": "TikTok"
  },
  {
    "id": "ord_dc164d85-f309-4d50-9990-9ede7aa8263e",
    "order_number": "ORD-0064",
    "platform": "Facebook"
  },
  {
    "id": "ord_fbabad0e-af59-4260-a4f4-4d94566116d6",
    "order_number": "ORD-0065",
    "platform": "Telegram"
  },
  {
    "id": "ord_e092962a-7428-4bac-aa16-1217b0044992",
    "order_number": "ORD-0066",
    "platform": "Telegram"
  },
  {
    "id": "ord_d4ea3c2b-d618-4fc4-8eb3-b8a4bd2fccf9",
    "order_number": "ORD-0067",
    "platform": "Facebook"
  },
  {
    "id": "ord_84aebf0f-7848-4d51-958f-660965fd0066",
    "order_number": "ORD-0068",
    "platform": "Telegram"
  },
  {
    "id": "ord_8ea1ebe8-c4a8-441f-8bb1-256b0349d051",
    "order_number": "ORD-0069",
    "platform": "Telegram"
  },
  {
    "id": "ord_2eb55050-3a7f-4cc4-8ce6-4c5b1296e1ff",
    "order_number": "ORD-0070",
    "platform": "Facebook"
  },
  {
    "id": "ord_83dc585c-8b65-4cc8-8660-f51b2c3389df",
    "order_number": "ORD-0071",
    "platform": "TikTok"
  },
  {
    "id": "ord_8e6ed305-2868-4c91-a0bd-1dcc5e8c8f69",
    "order_number": "ORD-0072",
    "platform": "TikTok"
  },
  {
    "id": "ord_b2f6db7b-66ed-4b45-a6da-ffdbeb90f29c",
    "order_number": "ORD-0073",
    "platform": "Telegram"
  },
  {
    "id": "ord_1f1c797e-520d-48f1-986e-1d66bf8ae40e",
    "order_number": "ORD-0074",
    "platform": "Telegram"
  },
  {
    "id": "ord_d9eaaa87-fd6b-4107-a5ad-bb8c6591e3ce",
    "order_number": "ORD-0075",
    "platform": "TikTok"
  },
  {
    "id": "ord_ef40e19c-be32-497e-9be3-fa44ea6d8a73",
    "order_number": "ORD-0076",
    "platform": "TikTok"
  },
  {
    "id": "ord_f7e67195-2fa3-41f0-bd0a-2bad214357bd",
    "order_number": "ORD-0077",
    "platform": "Telegram"
  },
  {
    "id": "ord_f1868a70-5f85-46b3-b886-f0ce34225a50",
    "order_number": "ORD-0078",
    "platform": "TikTok"
  },
  {
    "id": "ord_e45c41eb-2076-4844-9580-35283acc4a69",
    "order_number": "ORD-0080",
    "platform": "Facebook"
  },
  {
    "id": "ord_c09dfb04-bdf4-416d-925a-23b8e85a8909",
    "order_number": "ORD-0081",
    "platform": "TikTok"
  },
  {
    "id": "ord_9dd464b9-6f62-4c39-b6cb-41c4c754cf0f",
    "order_number": "ORD-0082",
    "platform": "TikTok"
  },
  {
    "id": "ord_1d131a4b-18a7-47c8-8052-c90ebecee887",
    "order_number": "ORD-0083",
    "platform": "TikTok"
  },
  {
    "id": "ord_3cfa8788-2e2d-4177-8613-0727400bcfea",
    "order_number": "ORD-0084",
    "platform": "TikTok"
  },
  {
    "id": "ord_fc708c67-5916-4a52-a416-93ea44b1dc60",
    "order_number": "ORD-0085",
    "platform": "Facebook"
  },
  {
    "id": "ord_b21a51c1-f168-4a48-80f3-ed0ea20bcb15",
    "order_number": "ORD-0086",
    "platform": "TikTok"
  },
  {
    "id": "ord_c492fc53-43eb-453d-8064-2e0595aef64f",
    "order_number": "ORD-0087",
    "platform": "Telegram"
  },
  {
    "id": "ord_70c2f170-c0f7-4d8e-a7b2-61a3f2c34758",
    "order_number": "ORD-0088",
    "platform": "TikTok"
  },
  {
    "id": "ord_1bf29e19-b7ae-490c-8120-9cfd49b25691",
    "order_number": "ORD-0089",
    "platform": "Telegram"
  },
  {
    "id": "ord_6610bdee-5e3d-460b-bd13-afeae015113e",
    "order_number": "ORD-0090",
    "platform": "Telegram"
  },
  {
    "id": "ord_16ef11fa-7e5b-4874-9f6d-b62e4fe829f4",
    "order_number": "ORD-0091",
    "platform": "Telegram"
  },
  {
    "id": "ord_b7bf4983-4d8e-4d57-8541-0fcb3ef89954",
    "order_number": "ORD-0092",
    "platform": "Telegram"
  },
  {
    "id": "ord_a9c6ef42-b62a-4f8c-9fd4-96ecae2639db",
    "order_number": "ORD-0093",
    "platform": "Telegram"
  },
  {
    "id": "ord_a73d5fab-1efc-4603-9a69-a94b2926f7a9",
    "order_number": "ORD-0095",
    "platform": "Telegram"
  },
  {
    "id": "ord_faa3ef2c-ec85-4483-b277-8e8598d439e6",
    "order_number": "ORD-0096",
    "platform": "Facebook"
  },
  {
    "id": "order_d997b8122f9a",
    "order_number": "ORD-0098",
    "platform": "Telegram"
  },
  {
    "id": "order_ea91a86635a5",
    "order_number": "ORD-0099",
    "platform": "TikTok"
  },
  {
    "id": "order_82523cf61d82",
    "order_number": "ORD-0101",
    "platform": "TikTok"
  },
  {
    "id": "order_ae81785e28f7",
    "order_number": "ORD-0103",
    "platform": "Facebook"
  },
  {
    "id": "order_39919606e879",
    "order_number": "ORD-0104",
    "platform": "TikTok"
  },
  {
    "id": "order_139e2dd4106b",
    "order_number": "ORD-0105",
    "platform": "Telegram"
  },
  {
    "id": "order_de7dd9901a1a",
    "order_number": "ORD-0107",
    "platform": "TikTok"
  },
  {
    "id": "order_9e9125f28f0f",
    "order_number": "ORD-0108",
    "platform": "Facebook"
  },
  {
    "id": "order_d08e31cea683",
    "order_number": "ORD-0109",
    "platform": "Facebook"
  },
  {
    "id": "order_783f1e083a09",
    "order_number": "ORD-0110",
    "platform": "Facebook"
  },
  {
    "id": "order_2dfb852f6ca4",
    "order_number": "ORD-0111",
    "platform": "Facebook"
  },
  {
    "id": "order_a7641db1b2de",
    "order_number": "ORD-0113",
    "platform": "TikTok"
  },
  {
    "id": "order_0a895c37da34",
    "order_number": "ORD-0114",
    "platform": "Telegram"
  },
  {
    "id": "order_0692827e6215",
    "order_number": "ORD-0115",
    "platform": "Telegram"
  },
  {
    "id": "order_22ff02388914",
    "order_number": "ORD-0116",
    "platform": "Facebook"
  },
  {
    "id": "order_2c94ef9237ef",
    "order_number": "ORD-0117",
    "platform": "Telegram"
  },
  {
    "id": "order_106a58093610",
    "order_number": "ORD-0121",
    "platform": "TikTok"
  },
  {
    "id": "order_af9829216e02",
    "order_number": "ORD-0122",
    "platform": "Telegram"
  },
  {
    "id": "order_f1a8dba999c5",
    "order_number": "ORD-0123",
    "platform": "TikTok"
  },
  {
    "id": "order_65bf809fadc7",
    "order_number": "ORD-0124",
    "platform": "TikTok"
  },
  {
    "id": "order_103f264e2e75",
    "order_number": "ORD-0125",
    "platform": "TikTok"
  },
  {
    "id": "order_a12a66269b96",
    "order_number": "ORD-0126",
    "platform": "TikTok"
  },
  {
    "id": "order_ca92c57d1843",
    "order_number": "ORD-0127",
    "platform": "TikTok"
  },
  {
    "id": "order_052ba9a3d450",
    "order_number": "ORD-0128",
    "platform": "TikTok"
  }
];

async function main() {
  const connectionString =
    process.env.DATABASE_URL_UNPOOLED || process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error("DATABASE_URL_UNPOOLED or DATABASE_URL is missing from .env");
  }

  const allowed = new Set(["Facebook", "TikTok", "Telegram"]);
  const ids = new Set();

  if (mappings.length !== 115) {
    throw new Error(`Expected 115 Excel-to-POS matches, got ${mappings.length}`);
  }

  for (const row of mappings) {
    if (!row.id || !row.order_number || !allowed.has(row.platform)) {
      throw new Error(`Invalid mapping row: ${JSON.stringify(row)}`);
    }
    if (ids.has(row.id)) {
      throw new Error(`Duplicate POS order ID: ${row.id}`);
    }
    ids.add(row.id);
  }

  const pool = new Pool({
    connectionString,
    ssl: { rejectUnauthorized: false },
  });

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    const updated = [];
    for (const row of mappings) {
      const result = await client.query(
        `UPDATE orders
         SET platform = $1
         WHERE id = $2
           AND order_number = $3
           AND (platform IS NULL OR btrim(platform) = '')
         RETURNING order_number`,
        [row.platform, row.id, row.order_number]
      );

      if (result.rowCount !== 1) {
        throw new Error(
          `Stopped safely: ${row.order_number} was not updated. ` +
          `The ID/order number may not match, or Platform is already populated.`
        );
      }
      updated.push(result.rows[0].order_number);
    }

    const counts = await client.query(
      `SELECT platform, COUNT(*)::int AS total
       FROM orders
       WHERE platform IS NOT NULL AND btrim(platform) <> ''
       GROUP BY platform
       ORDER BY platform`
    );

    await client.query("COMMIT");
    console.log(`Successfully updated ${updated.length} orders.`);
    console.table(counts.rows);
  } catch (error) {
    await client.query("ROLLBACK");
    throw error;
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
