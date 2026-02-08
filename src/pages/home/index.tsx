
import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import IssuesTable from "./components/IssuesTable";
import { AdvanceSelectSimple } from "izen-react-starter";

export default function DashboardPage() {
  const [searchParams] = useSearchParams();
  const [selectedFilters, setSelectedFilter] = useState<any>({ level: "All", type: "All", date: "All" });
  
  // Dummy data for issues
  const dummyIssues: any[] = [
    {
      id: 1,
      title: "TITLE 1 ISsues",
      details: "Unauthorized access attempt in sector A",
      level: "Level1",
      type: "Security",
      status: "Open",
      createdAt: "2024-01-15T10:30:00Z",
      updatedAt: "2024-01-15T10:30:00Z"
    },
    {
      id: 2,
      title: "Parking Space Issue",
      details: "Vehicle parked in restricted area",
      level: "Level2",
      type: "Parking",
      status: "Closed",
      createdAt: "2024-01-14T14:20:00Z",
      updatedAt: "2024-01-14T15:45:00Z"
    },
    {
      id: 3,
      title: "Maintenance Required",
      details: "HVAC system needs inspection",
      level: "Level3",
      type: "Maintenance",
      status: "Open",
      createdAt: "2024-01-13T09:15:00Z",
      updatedAt: "2024-01-13T09:15:00Z"
    },
    {
      id: 4,
      title: "Gate Malfunction",
      details: "Main entrance gate not responding",
      level: "Level1",
      type: "Security",
      status: "Closed",
      createdAt: "2024-01-12T16:40:00Z",
      updatedAt: "2024-01-12T18:20:00Z"
    }
  ];

  const dummyData: any = {
    items: dummyIssues,
    meta: {
      totalItems: 4,
      itemCount: 4,
      itemsPerPage: 25,
      totalPages: 1,
      currentPage: 1
    },
    links: {
      first: '/issues?page=1&limit=25',
      previous: '',
      next: '',
      last: '/issues?page=1&limit=25'
    }
  };

  // const { data, isLoading, refetch } = useGetSingle<PaginationApiType<Issue>>(`/issues`, {
  //   limit: pageLimit, page: page, search: search, level: selectedFilters.level, type: selectedFilters.type, date: selectedFilters.date
  // });

  // Using dummy data
  const data = dummyData;
  const isLoading = false;
  const refetch = () => console.log("Refetching...");


  return (
    <main className="w-full px-6 py-12">
      <div className="flex flex-col gap-8">
        {/* Main Content */}
        <div className="flex flex-1 flex-col gap-8">
          {/* Dashboard Content Section */}
          <section id="dashboard-content" className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div className="flex flex-col space-y-4">
              {isLoading ? (
                <div className="text-center py-8 text-muted-foreground">Loading issues...</div>
              ) : (
                <>
                  <div>
                    <h1 className="text-3xl font-bold text-center mb-2">Issue Monitor</h1>
                    <p className="text-muted-foreground text-center">Track and manage all issues with advanced filtering</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <AdvanceSelectSimple
                      className='dark:text-black bg-white'
                      title="Level"
                      name="level"
                      disabled={false}
                      value={selectedFilters ? selectedFilters.level : ""}
                      options={[{ label: "All", value: "All" }, { label: "Level 1", value: "Level1" }, { label: "Level 2", value: "Level2" }, { label: "Level 3", value: "Level3" }]}
                      selected={selectedFilters ? selectedFilters.level : ""}
                      placeholder='Please Select'
                      icon={<></>}
                      error={""}
                      type='single'
                      onChange={e => {
                        console.log("Selected Level:", e.target.value);
                        setSelectedFilter((prev) => { return { ...prev, level: e.target.value } });
                      }}
                    />
                    <AdvanceSelectSimple
                      className='dark:text-black'
                      title="Type"
                      name="type"
                      disabled={false}
                      value={selectedFilters ? selectedFilters.type : ""}
                      options={[{ label: "All", value: "All" }, { label: "Security", value: "Security" }, { label: "Parking", value: "Parking" }, { label: "Maintenance", value: "Maintenance" }]}
                      selected={selectedFilters ? selectedFilters.type : ""}
                      placeholder='Please Select'
                      icon={<></>}
                      error={""}
                      type='single'
                      onChange={e => {
                        console.log("Selected Type:", e.target.value);
                        setSelectedFilter((prev) => { return { ...prev, type: e.target.value } });
                      }}
                    />
                    <div>
                      <label className="block text-sm font-bold mb-2">Date</label>
                      <input
                        type="date"
                        value={selectedFilters.date}
                        className="w-full rounded-md border p-2 text-sm outline-2 placeholder:text-gray-500"
                        onChange={e => {
                          console.log("Selected Date:", e.target.value);
                          setSelectedFilter((prev) => { return { ...prev, date: e.target.value } });
                        }}
                      />
                    </div>
                  </div>

                  <div className="mt-6">
                    <IssuesTable items={data} setItems={refetch} />
                  </div>
                </>
              )}
            </div>
          </section>

          <header id="api-structure" className="text-left">
            <h2 className="font-heading mt-2 text-2xl font-bold">How it works</h2>
            <p className="mt-2 text-base text-muted-foreground">
              Fetch and display issues with filtering, pagination, and real-time updates.
            </p>
          </header>

          {/* API Flow Section */}
          <section className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div>
              <div className="text-sm font-semibold text-muted-foreground">Backend API Flow</div>
              <h2 className="text-lg font-bold">Fetch Issues</h2>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`// GET /issues
GET /issues?limit=25&page=1&search=&level=All&type=All&date=All

Response:
{
  "items": [
    {
      "id": 1,
      "title": "Issue Title",
      "description": "Issue Description",
      "level": "Level1",
      "type": "Security",
      "status": "open",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z"
    }
  ],
  "meta": {
    "totalItems": 100,
    "itemCount": 25,
    "itemsPerPage": 25,
    "totalPages": 4,
    "currentPage": 1
  },
  "links": {
    "first": "/issues?page=1&limit=25",
    "previous": "",
    "next": "/issues?page=2&limit=25",
    "last": "/issues?page=4&limit=25"
  }
}`}
              </pre>
            </div>
          </section>

          {/* Implementation Section */}
          <section id="implementation" className="space-y-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
            <div>
              <div className="text-sm font-semibold text-muted-foreground">Types & Interfaces</div>
              <h2 className="text-lg font-bold">Data Structure</h2>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`// src/types/pagesData.ts
export interface Issue {
  id: number;
  title: string;
  details: string;
  level: "Level1" | "Level2" | "Level3";
  type: "Security" | "Parking" | "Maintenance";
  status: string;
  createdAt: string;
  updatedAt: string;
}

export const LeveloptionsArray = [
  { label: "All", value: "All" },
  { label: "Level 1", value: "Level1" },
  { label: "Level 2", value: "Level2" },
  { label: "Level 3", value: "Level3" }
];

export const typeOptions = [
  { label: "All", value: "All" },
  { label: "Security", value: "Security" },
  { label: "Parking", value: "Parking" },
  { label: "Maintenance", value: "Maintenance" }
];

export interface PaginationApiType<T> {
  items: T[];
  meta: {
    totalItems: number;
    itemCount: number;
    itemsPerPage: number;
    totalPages: number;
    currentPage: number;
  };
  links: {
    first: string;
    previous: string;
    next: string;
    last: string;
  };
}`}
              </pre>
            </div>

            <div>
              <div className="text-sm font-semibold text-muted-foreground">Component Logic</div>
              <h2 className="text-lg font-bold">Dashboard Implementation</h2>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`// src/pages/home/index.tsx
import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import { useGetSingle } from 'izen-react-starter';

export default function DashboardPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Number(searchParams.get('page') || 1);
  const pageLimit = Number(searchParams.get('limit') || 25);
  const search = searchParams.get('search') || '';
  
  const [selectedFilters, setSelectedFilter] = useState({
    level: "All",
    type: "All",
    date: "All"
  });

  // Fetch issues with filters and pagination
  const { data, isLoading, refetch } = useGetSingle<PaginationApiType<Issue>>(
    \`/issues\`,
    {
      limit: pageLimit,
      page: page,
      search: search,
      level: selectedFilters.level,
      type: selectedFilters.type,
      date: selectedFilters.date
    }
  );

  return (
    <div>
      {/* Filters */}
      <AdvanceSelectSimple
        title="Level"
        name="level"
        value={selectedFilters.level}
        options={LeveloptionsArray}
        onChange={e => {
          setSelectedFilter(prev => ({
            ...prev,
            level: e.target.value
          }));
        }}
      />

      {/* Issues Table */}
      <IssuesTable items={data} setItems={refetch} />
    </div>
  );
}`}
              </pre>
            </div>

            <div>
              <div className="text-sm font-semibold text-muted-foreground">IssuesTable Component</div>
              <h2 className="text-lg font-bold">Complete Table Implementation</h2>
              <pre className="mt-3 overflow-x-auto rounded-lg bg-muted p-4 text-sm leading-6 text-foreground">
{`// src/pages/home/components/IssuesTable.tsx
import TableHeader from "@/components/TableHeader";
import { useState } from "react";
import { PaginationApiType } from "@/types/table/PaginationTypes";
import { useSearchParams } from "react-router-dom";
import { Issue } from "@/types/pagesData";
import IssueInfo from "./IssueInfo";
import CustomFormLayout from "@/components/shared/form/CustomFormLayout";
import { issueSchema } from "@/lib/validation/zodSchema";
import IssueForm from "./forms/IssueForm";
import { useAxiosAuth, onDelete } from 'izen-react-starter';
import { Button, Modal, Pagination, TableActions, useToast } from "izen-react-starter";

export default function IssuesTable({ 
  items: data, 
  setItems 
}: { 
  items: PaginationApiType<Issue> | undefined;
  setItems: any;
}) {
  const [isEdit, setIsEdit] = useState(false);
  const [searchParams] = useSearchParams();
  const search = searchParams.get('search') || '';
  const { toast } = useToast();
  const axios = useAxiosAuth();
  const [isOpen, setIsOpen] = useState("none");
  const [currentItem, setCurrentItem] = useState<Issue | null>(null);
  const [openDeleteDialog, setIsOpenDialog] = useState(false);

  const handleSelection = (selectedItem: Issue, type: number) => {
    setCurrentItem(selectedItem);
    switch (type) {
      case 1: // Edit
        setIsEdit(true);
        setIsOpen("edit");
        break;
      case 2: // View
        setIsEdit(false);
        setIsOpen("issueReport");
        break;
      case 3: // Delete
        setIsOpenDialog(true);
        break;
    }
  };

  return (
    <>
      <div className="w-full rounded-sm border">
        <table className="w-full table-auto">
          <TableHeader
            headers={["ID", "Client", "Location", "Issue", "Created", "Level", "Actions"]}
          />
          <tbody>
            {data?.items?.map((item) => (
              <tr key={item.id}>
                <td className="border-b py-2 px-2 text-center">{item.id}</td>
                <td className="border-b py-2 px-2 text-center">{item.title}</td>
                <td className="border-b py-2 px-2 text-center">{item.details}</td>
                <td className="border-b py-2 px-2 text-center">{item.type}</td>
                <td className="border-b py-2 px-2 text-center">{item.createdAt}</td>
                <td className="border-b py-2 px-2 text-center">{item.level}</td>
                <td className="border-b py-2 px-2 text-center">
                  <TableActions
                    handleAction={handleSelection}
                    Item={item}
                    viewShowBtn={true}
                    showEdit={true}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {data?.links && (
          <Pagination meta={data.meta} links={data.links} />
        )}

        {/* View/Edit/Delete Modals */}
        <Modal isOpen={isOpen === 'issueReport'} onClose={() => setIsOpen("")}>
          <IssueInfo issue={currentItem} />
        </Modal>

        <Modal isOpen={isOpen === 'edit'} onClose={() => setIsOpen("")}>
          <CustomFormLayout
            item={currentItem}
            url='/issues'
            validationSchema={issueSchema}
            onSave={(updated) => {
              setItems((prev) => ({
                ...prev,
                items: prev.items.map(i => i.id === updated.id ? updated : i)
              }));
              setIsOpen("");
            }}
          >
            <IssueForm issue={currentItem} />
          </CustomFormLayout>
        </Modal>

        <Modal isOpen={openDeleteDialog} onClose={() => setIsOpenDialog(false)}>
          <p>Are you sure you want to delete?</p>
          <Button onClick={() => {
            onDelete({
              url: \`/issues/\${currentItem?.id}\`,
              item: currentItem,
              axios,
              toast,
              onSuccess: setItems
            });
            setIsOpenDialog(false);
          }}>Yes</Button>
          <Button onClick={() => setIsOpenDialog(false)}>No</Button>
        </Modal>
      </div>
    </>
  );
}`}
              </pre>
            </div>
          </section>

          {/* Notes Section */}
          <section className="rounded-2xl border border-border bg-card p-5 shadow-sm">
            <h2 className="text-lg font-bold">Dashboard Features</h2>
            <ul className="mt-2 list-disc space-y-2 pl-5 text-muted-foreground">
              <li>Filter issues by level, type, and date</li>
              <li>Pagination support with configurable page limits</li>
              <li>Real-time search across all issues</li>
              <li>Automatic data refetching on filter changes</li>
              <li>Responsive grid layout for mobile and desktop</li>
            </ul>
          </section>
        </div>
      </div>
    </main>
  )
}
