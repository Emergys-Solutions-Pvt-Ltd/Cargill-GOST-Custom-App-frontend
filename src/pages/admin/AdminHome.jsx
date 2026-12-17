import { useContext, useEffect, useState } from 'react';
import showToast from '@/components/common/showToast';
import { LanguageContext } from '@/context/LanguageContext';
import { AddIcon, AdminPanelSettingsIcon, DeleteIcon, EditIcon } from '@/components/icons';
import Typography from '@/components/common/Typography';
import Card from '@/components/common/Card';
import SearchInput from '@/components/common/SearchInput';
import Button from '@/components/common/Button';
import DataTable from '@/components/common/DataTable';
import ActionMenu from '@/components/common/ActionMenu';
import Modal from '@/components/common/Modal';
import ConfirmDialog from '@/components/common/ConfirmDialog';
import FormField from '@/components/common/FormField';
import TextInput from '@/components/common/TextInput';
import Select from '@/components/common/Select';
import { getInitials, getUserErrorKey } from '@/utils/userUtils';
import { addUser, deleteUsers, editUser, getUsers } from '@/config/listAPI';
import { cn } from '@/lib/utils';

const ADMIN_ROLE = 'sysadmin';
const emptyUser = { roleCode: 'user', userName: '', email: '', phoneNo: '' };
const emptyUserPage = { users: [], totalItems: 0, totalPages: 0 };

/** Round initials badge next to a user's name: tinted blue for admins, purple for users. */
const UserAvatar = ({ name, isAdmin }) => (
  <span
    className={cn(
      'flex size-8 shrink-0 items-center justify-center rounded-full',
      isAdmin ? 'bg-avatar-admin/15 text-avatar-admin' : 'bg-avatar-user/15 text-avatar-user',
    )}
  >
    <Typography variant="avatarInitials">{getInitials(name)}</Typography>
  </span>
);

/** Admin > Access Control: searchable, sortable, paged list of users from the RBAC API, with Add User and a row menu to edit (same popup) or delete (with confirmation). */
const AdminHome = () => {
  const { t } = useContext(LanguageContext);
  const [userPage, setUserPage] = useState(emptyUserPage);
  const [isLoadingUsers, setIsLoadingUsers] = useState(true);
  const [reloadCount, setReloadCount] = useState(0);
  const [searchText, setSearchText] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(8);
  const [sort, setSort] = useState({ column: '', direction: 'asc' });
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [userForm, setUserForm] = useState(emptyUser);
  const [editingUserGuid, setEditingUserGuid] = useState(null);
  const [isSavingUser, setIsSavingUser] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const isEditingUser = editingUserGuid !== null;

  // Reload the list whenever the submitted search, page, page size or sort change
  useEffect(() => {
    let isCancelled = false;
    const fetchUsers = async () => {
      setIsLoadingUsers(true);
      try {
        const { data: { users, pagination } } = await getUsers({
          search: submittedSearch,
          page,
          pageSize: limit,
          sortBy: sort.column || undefined,
          sortOrder: sort.column ? sort.direction : undefined,
        });
        if (!isCancelled) setUserPage({ users, totalItems: pagination.totalItems, totalPages: pagination.totalPages });
      } catch (error) {
        console.error('Loading users failed', error);
        if (!isCancelled) showToast(t(getUserErrorKey(error)));
      } finally {
        if (!isCancelled) setIsLoadingUsers(false);
      }
    };
    fetchUsers();
    
    return () => {
      isCancelled = true;
    };
  }, [submittedSearch, page, limit, sort, reloadCount, t]);

  const reloadUsers = () => setReloadCount((count) => count + 1);

  const roleOptions = [
    { label: t('user'), value: 'user' },
    { label: t('admin'), value: ADMIN_ROLE },
  ];
  // Mobile number is required when adding; when editing it may be left empty
  const isUserFormComplete =
    userForm.userName.trim() !== '' && userForm.email.trim() !== '' && (isEditingUser || userForm.phoneNo.trim() !== '');

  const userModalConfirmLabel = isEditingUser
    ? t(isSavingUser ? 'saving' : 'save')
    : t(isSavingUser ? 'adding' : 'add');

  const handleSearchChange = (event) => setSearchText(event.target.value);

  // Search only runs when the admin presses Enter
  const handleSearchKeyDown = (event) => {
    if (event.key !== 'Enter') return;
    setSubmittedSearch(searchText.trim());
    setPage(1);
  };

  const handleLimitChange = (size) => {
    setLimit(size);
    setPage(1);
  };

  // Click a column to sort by it, again to reverse
  const toggleSort = (column) => {
    setSort((current) => ({
      column,
      direction: current.column === column && current.direction === 'asc' ? 'desc' : 'asc',
    }));
    setPage(1);
  };

  const updateUserFormField = (field, value) => setUserForm((user) => ({ ...user, [field]: value }));

  const handleUserModalOpenChange = (isOpen) => {
    if (!isOpen) {
      setUserForm(emptyUser);
      setEditingUserGuid(null);
    }
    setIsUserModalOpen(isOpen);
  };

  // Opens the same popup as Add User, filled with this user's details
  const openEditUser = ({ userGuid, roleCode, userName, email, phoneNo }) => {
    setUserForm({ roleCode, userName, email, phoneNo: phoneNo ?? '' });
    setEditingUserGuid(userGuid);
    setIsUserModalOpen(true);
  };

  const saveUser = async () => {
    setIsSavingUser(true);
    try {
      if (isEditingUser) {
        await editUser({ userGuid: editingUserGuid, ...userForm });
        showToast(t('userUpdated'));
      } else {
        await addUser(userForm);
        showToast(t('userAdded'));
        setPage(1);
      }
      handleUserModalOpenChange(false);
      reloadUsers();
    } catch (error) {
      console.error('Saving user failed', error);
      showToast(t(getUserErrorKey(error)));
    } finally {
      setIsSavingUser(false);
    }
  };

  // Errors are shown as a toast, so the confirmation closes either way
  const deleteUser = async () => {
    try {
      await deleteUsers({ userGuids: [userToDelete.userGuid] });
      showToast(t('userDeleted'));
      // Deleting the only row on a later page moves back one page (which reloads); otherwise reload this page
      if (userPage.users.length === 1 && page > 1) setPage(page - 1);
      else reloadUsers();
    } catch (error) {
      console.error('Deleting user failed', error);
      showToast(t(getUserErrorKey(error)));
    }
  };

  const getUserActions = (user) => [
    { id: 'edit', label: t('edit'), icon: <EditIcon />, onClick: () => openEditUser(user) },
    { id: 'delete', label: t('delete'), icon: <DeleteIcon />, isDestructive: true, onClick: () => setUserToDelete(user) },
  ];

  const columns = [
    { key: 'roleCode', header: t('userRole'), render: (user) => t(user.roleCode === ADMIN_ROLE ? 'admin' : 'user') },
    {
      key: 'userName',
      header: t('userName'),
      render: (user) => (
        <span className="flex items-center gap-2.5">
          <UserAvatar name={user.userName} isAdmin={user.roleCode === ADMIN_ROLE} />
          {user.userName}
        </span>
      ),
    },
    { key: 'email', header: t('userEmail') },
    { key: 'phoneNo', header: t('mobileNumber'), sortable: false },
    { key: 'actions', header: t('actions'), sortable: false, render: (user) => <ActionMenu items={getUserActions(user)} /> },
  ];

  return (
    <main className="flex flex-col gap-5 h-[calc(100%-30px)]">
      <header className="flex flex-col gap-2">
        <Typography variant="pageHeading">{t('admin')}</Typography>
        <Typography variant="ticketDescription">{t('userManagementControl')}</Typography>
      </header>

      <Card className="h-[calc(100%-68px)]">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="flex size-7.5 shrink-0 items-center justify-center rounded-sm border border-border bg-icon-surface text-brand-dark [&>svg]:size-4.5">
              <AdminPanelSettingsIcon />
            </span>
            <Typography variant="sectionHeading" as="h2">
              {t('accessControl')}
            </Typography>
          </div>
          <div className="flex items-center gap-3.5">
            <SearchInput value={searchText} onChange={handleSearchChange} onKeyDown={handleSearchKeyDown} placeholder={t('search')} className="h-8.5" />
            <Button
              text={t('addUser')}
              icon={<AddIcon />}
              variant="outline"
              className="h-8.5"
              onClick={() => setIsUserModalOpen(true)}
            />
          </div>
        </div>

        <DataTable
          columns={columns}
          rows={userPage.users}
          rowKey="userGuid"
          loading={isLoadingUsers}
          sort={{ ...sort, toggle: toggleSort }}
          pagination={{
            page,
            limit,
            totalItems: userPage.totalItems,
            totalPages: userPage.totalPages,
            sizes: [8, 20, 50],
            onPageChange: setPage,
            onLimitChange: handleLimitChange,
          }}
        />
      </Card>

      <Modal
        open={isUserModalOpen}
        onOpenChange={handleUserModalOpenChange}
        title={isEditingUser ? t('editUser') : t('addNewUser')}
        confirmLabel={userModalConfirmLabel}
        onConfirm={saveUser}
        isConfirmDisabled={!isUserFormComplete || isSavingUser}
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField label={t('userRole')}>
            <Select
              value={userForm.roleCode}
              options={roleOptions}
              onChange={(role) => updateUserFormField('roleCode', role ?? emptyUser.roleCode)}
              isDisabled={isSavingUser}
              className="h-8.5 w-full"
              hideSearch={true}
              hideNone={true}
            />
          </FormField>
          <FormField label={t('userName')} isRequired>
            <TextInput
              value={userForm.userName}
              onChange={(event) => updateUserFormField('userName', event.target.value)}
              placeholder={t('userNamePlaceholder')}
              className="h-8.5 w-full"
              disabled={isSavingUser}
            />
          </FormField>
          <FormField label={t('email')} isRequired>
            <TextInput
              type="email"
              value={userForm.email}
              onChange={(event) => updateUserFormField('email', event.target.value)}
              placeholder={t('emailPlaceholder')}
              className="h-8.5 w-full"
              disabled={isSavingUser}
            />
          </FormField>
          <FormField label={t('mobileNumber')} isRequired={!isEditingUser}>
            <TextInput
              type="tel"
              value={userForm.phoneNo}
              onChange={(event) => updateUserFormField('phoneNo', event.target.value)}
              placeholder={t('mobileNumberPlaceholder')}
              className="h-8.5 w-full"
              disabled={isSavingUser}
            />
          </FormField>
        </div>
      </Modal>

      {userToDelete && (
        <ConfirmDialog
          title={t('deleteUser')}
          message={t('confirmDeleteSelectedUser')}
          onConfirm={deleteUser}
          onClose={() => setUserToDelete(null)}
        />
      )}
    </main>
  );
};

export default AdminHome;
