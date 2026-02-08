import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useAxiosAuth, onDelete, TableHeader } from 'izen-react-starter';
import { Button, Modal, Pagination, TableActions, useToast } from "izen-react-starter";

export default function IssuesTable({ items: data, setItems }: { items: any | undefined, setItems: any }) {
    const [isEdit, setIsEdit] = useState(false);
    const [searchParams,] = useSearchParams();
    const search = searchParams.get('search') || '';
    const { toast } = useToast()
    const axios = useAxiosAuth();
    const [isOpen, setIsOpen] = useState("none");
    const [currentItem, setCurrentItem] = useState<any | null>(data ? (data.items?.length > 0 ? data[0] : null) : null);
    const [openDeleteDialog, setIsOpenDialog] = useState(false);



    const handleSelection = function (selectedItem: any, type: number) {
        setCurrentItem(selectedItem);

        switch (type) {
            case 1:
                setIsEdit(true);
                setIsOpen("edit");
                break;
            case 2:
                setIsEdit(false);
                setIsOpen("issueReport");
                break;
            case 3:
                setIsOpenDialog(true);
                break;
        }
    };




    return (
        <>
            <div className="w-full rounded-sm border border-stroke bg-white pb-2.5 shadow-default sm:px-7.5 xl:pb-1 mt-3">
                <div className="max-w-full overflow-x-auto">
                    <table className="w-full table-auto">
                        <TableHeader
                            headers={["ID", 'Client', 'Location', "Issue", "Create at", "Create By", "Level", "Actions"]}
                            withActions={false}
                        />
                        <tbody>
                            {data?.items?.map(function (item) {
                                return (
                                    <tr
                                        key={item.id}
                                        className="cursor-pointer"

                                    >

                                        <td className="border-b border-[#eee] py-2 px-2 text-center">
                                            <h5 className="font-semibold text-black text-center">
                                                {item.id}
                                            </h5>
                                        </td>
                                        <td className="border-b border-[#eee] py-2 px-2 text-center">
                                            <h5 className="text-black">
                                                {item.title}
                                            </h5>
                                        </td>
                                        <td className="border-b border-[#eee] py-2 px-2 text-center">
                                            <h5 className="text-black">
                                                {item.details}
                                            </h5>
                                        </td>
                                        <td className="border-b border-[#eee] py-2 px-2 bg-green-500 text-center">
                                            <h5 className="text-black">
                                                {item.type}
                                            </h5>
                                        </td>
                                        <td className="border-b border-[#eee] py-2 px-2 text-center">
                                            <h5 className="text-black">
                                            </h5>
                                        </td>
                                        <td className="border-b border-[#eee] py-2 px-2 text-center">
                                            <h5 className="text-black">
                                                Admin
                                            </h5>
                                        </td>

                                        <td className="border-b border-[#eee] py-2 px-2 text-center">
                                            <h5 className="text-black">
                                                {item.level}
                                            </h5>
                                        </td>

                                        <td className="border-b border-[#eee] py-2 px-2 text-center">
                                            <TableActions
                                                link='/issues'
                                                handleAction={handleSelection}
                                                Item={item}
                                                viewShowBtn={true}
                                                showEdit={true}
                                            />
                                        </td>
                                    </tr>
                                )
                            })}
                        </tbody>
                    </table>
                    {data?.links &&
                        <Pagination meta={data.meta} links={data.links} url={`/dashboard/?${search ? "search=" + search + "&" : ""}`} />
                    }
                </div>
                <div className="flex gap-3 mb-4">
                    <Modal
                        userPopup={true}
                        key={"IssueReport"}
                        isOpen={isOpen === 'issueReport'}
                        onClose={() => { setIsOpen("") }}
                        className={'!bg-background !px-1 mt-0 pt-0 w-full lg:w-[85%]'}>
                        <header className="flex items-center justify-between border-b p-4">
                            <h5 className='text-2xl font-bold px-4'>{"Issue Type "} <span className="text-blue-500">{currentItem?.issueType?.name}</span></h5>
                            <h5 className='text-2xl font-bold px-4'>{"Issue # "} <span className="text-blue-500">{currentItem?.id}</span></h5>
                        </header>
                        {currentItem?.title}
                    </Modal>
                </div>


                <div className="flex gap-3 mb-4">
                    <Modal
                        key="edit"
                        isOpen={isOpen === 'edit'}
                        onClose={() => {
                            setIsOpen("");
                            setCurrentItem(null);
                        }}
                        className="!bg-background !px-1"
                    >
                        <h5 className='text-2xl font-bold px-4 mb-4'>Update Issue</h5>
                        {currentItem?.title }
                    </Modal>

                </div>


                <div className="flex gap-3 mb-4">
                    <Modal
                        key={"delete"}
                        userPopup={true}
                        isOpen={openDeleteDialog}
                        onClose={() => { setIsOpenDialog(false) }}
                        className={'!bg-background !px-1'}
                    >
                        <div className="rounded-md bg-gray-50 p-4 md:p-6">
                            <p>Are you sure you want to delete?</p>
                            <div className="flex items-center justify-between mt-4">
                                <Button
                                    className="flext-1 bg-red-500 disabled:bg-gray-500"
                                    onClick={() => {
                                        onDelete({ url: `#`, item: currentItem, axios: axios, toast: toast, onSuccess: setItems });
                                        setIsOpenDialog(false);
                                    }}>
                                    Yes
                                </Button>
                                <Button className="flext-1" onClick={() => setIsOpenDialog(false)}>No</Button>
                            </div>
                        </div>
                    </Modal>

                </div>
            </div>
        </>
    );
}